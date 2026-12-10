// three.js scene for the home hero: the Coozin app on a 3D phone, with
// service icons orbiting it. HeroPhone loads this module on demand, so
// three.js never lands in the first-load bundle.
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  type Material,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  type Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { gsap } from "@/lib/gsap";

export type Rgb = readonly [number, number, number];

export type PhoneSceneColors = {
  primary: Rgb;
  primaryForeground: Rgb;
  card: Rgb;
  foreground: Rgb;
};

export type PhoneSceneOptions = {
  /** Element the canvas is placed in; its size is the canvas size. */
  stage: HTMLElement;
  /** Static phone image, shown until the scene is ready. */
  fallback: HTMLElement;
  /** Section whose scroll-out drives the exit motion. */
  section: HTMLElement;
  screenUrl: string;
  /** lucide icon markup (stroke="currentColor"), one per orbiting tile. */
  iconSvgs: readonly string[];
  colors: PhoneSceneColors;
  /** Small screens render fewer pixels. */
  compact: boolean;
  signal: AbortSignal;
};

export type PhoneScene = { destroy: () => void };

type Tile = {
  object: Group;
  angle: number;
  height: number;
  state: { spread: number; scale: number };
};

// Proportions measured from public/mobile1.png: a 1951 × 4096 px outline with
// a 300 px corner radius, around a 1838 × 3984 px screen (242 px radius).
const PHONE_HEIGHT = 2.4;
const PX = PHONE_HEIGHT / 4096;
const PHONE = {
  width: 1951 * PX,
  radius: 300 * PX,
  screenWidth: 1838 * PX,
  screenHeight: 3984 * PX,
  screenRadius: 242 * PX,
  depth: 0.06,
  bevel: 0.025,
  restingTurn: -0.38,
} as const;
const SURFACE_GAP = 0.002;
const SCREEN_Z = PHONE.depth / 2 + PHONE.bevel + SURFACE_GAP;

// At the screen's depth the phone fills three quarters of the stage height,
// exactly like the static image (inset-y-1/8 in HeroPhone), so the cross-fade
// between the two is seamless.
const VISIBLE_HEIGHT = PHONE_HEIGHT / 0.75;
const FIELD_OF_VIEW = 30;

const TILE = {
  size: 0.46,
  radius: 0.13,
  depth: 0.05,
  bevel: 0.03,
  icon: 0.27,
} as const;
const ICON_PIXELS = 256;
const ORBIT = {
  radiusX: 1.2,
  radiusZ: 0.95,
  speed: 0.16,
  offset: 0.4,
} as const;
// Each tile rides the orbit at its own height, so they never line up.
const TILE_HEIGHTS = [0.78, -0.42, 0.18, -0.86, 0.5, -0.08] as const;

function toColor([r, g, b]: Rgb): Color {
  return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
}

function toCss([r, g, b]: Rgb, alpha = 1): string {
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function roundedRect(width: number, height: number, radius: number): Shape {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(x + width, y + height - radius);
  shape.absarc(
    x + width - radius,
    y + height - radius,
    radius,
    0,
    Math.PI / 2,
    false,
  );
  shape.lineTo(x + radius, y + height);
  shape.absarc(
    x + radius,
    y + height - radius,
    radius,
    Math.PI / 2,
    Math.PI,
    false,
  );
  shape.lineTo(x, y + radius);
  shape.absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return shape;
}

// A rounded slab centred on z = 0. The bevel grows the outline by `bevel`,
// so the extruded shape is inset by the same amount to keep the final size.
// Material group 0 is the front and back faces, group 1 the rim.
function createSlab(
  width: number,
  height: number,
  radius: number,
  depth: number,
  bevel: number,
): ExtrudeGeometry {
  const geometry = new ExtrudeGeometry(
    roundedRect(width - bevel * 2, height - bevel * 2, radius - bevel),
    {
      depth,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 6,
      curveSegments: 24,
    },
  );
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function createScreenGeometry(): ShapeGeometry {
  const geometry = new ShapeGeometry(
    roundedRect(PHONE.screenWidth, PHONE.screenHeight, PHONE.screenRadius),
    24,
  );
  // ShapeGeometry uses raw x/y as UVs; map them onto the 0..1 texture space.
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let index = 0; index < position.count; index += 1) {
    uv.setXY(
      index,
      position.getX(index) / PHONE.screenWidth + 0.5,
      position.getY(index) / PHONE.screenHeight + 0.5,
    );
  }
  uv.needsUpdate = true;
  return geometry;
}

function create2dCanvas(
  size: number,
): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas is unavailable");
  return [canvas, context];
}

async function createIconTexture(
  svg: string,
  color: Rgb,
): Promise<CanvasTexture> {
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    svg.replace(/currentColor/g, toCss(color)),
  )}`;
  await image.decode();
  const [canvas, context] = create2dCanvas(ICON_PIXELS);
  context.drawImage(image, 0, 0, ICON_PIXELS, ICON_PIXELS);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function createShadowTexture(color: Rgb): CanvasTexture {
  const size = 128;
  const [canvas, context] = create2dCanvas(size);
  const middle = size / 2;
  const gradient = context.createRadialGradient(
    middle,
    middle,
    0,
    middle,
    middle,
    middle,
  );
  gradient.addColorStop(0, toCss(color, 0.35));
  gradient.addColorStop(1, toCss(color, 0));
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

async function loadTextures({
  screenUrl,
  iconSvgs,
  colors,
}: PhoneSceneOptions) {
  const [screen, ...icons] = await Promise.all([
    new TextureLoader().loadAsync(screenUrl),
    // Orange tiles carry a light icon, light tiles an orange one.
    ...iconSvgs.map((svg, index) =>
      createIconTexture(
        svg,
        index % 2 === 0 ? colors.primaryForeground : colors.primary,
      ),
    ),
  ]);
  screen.colorSpace = SRGBColorSpace;
  return { screen, icons };
}

function createEnvironment(renderer: WebGLRenderer) {
  const generator = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = generator.fromScene(room, 0.04);
  room.dispose();
  generator.dispose();
  return target;
}

function createPhone(
  colors: PhoneSceneColors,
  screenTexture: Texture,
  environmentMap: Texture,
): Group {
  const cap = new MeshPhysicalMaterial({
    color: toColor(colors.foreground),
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
  });
  const rim = new MeshPhysicalMaterial({
    color: toColor(colors.primary),
    metalness: 0.6,
    roughness: 0.32,
  });
  const body = new Mesh(
    createSlab(
      PHONE.width,
      PHONE_HEIGHT,
      PHONE.radius,
      PHONE.depth,
      PHONE.bevel,
    ),
    [cap, rim],
  );

  const screenGeometry = createScreenGeometry();
  const screen = new Mesh(
    screenGeometry,
    new MeshBasicMaterial({ map: screenTexture, toneMapped: false }),
  );
  screen.position.z = SCREEN_Z;

  // Cover glass: a black base adds nothing but the room's reflection, which
  // slides across the screen as the phone turns. Its own, weaker copy of the
  // environment keeps the reflection from washing out the app on screen.
  const glass = new Mesh(
    screenGeometry,
    new MeshPhysicalMaterial({
      color: new Color(0, 0, 0),
      roughness: 0.08,
      envMap: environmentMap,
      envMapIntensity: 0.3,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  glass.position.z = SCREEN_Z + SURFACE_GAP;

  const phone = new Group();
  phone.add(body, screen, glass);
  return phone;
}

function createTiles(
  colors: PhoneSceneColors,
  iconTextures: readonly CanvasTexture[],
) {
  const geometry = createSlab(
    TILE.size,
    TILE.size,
    TILE.radius,
    TILE.depth,
    TILE.bevel,
  );
  const iconGeometry = new PlaneGeometry(TILE.icon, TILE.icon);
  const tileMaterial = (color: Rgb) =>
    new MeshPhysicalMaterial({
      color: toColor(color),
      roughness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
    });
  const accent = tileMaterial(colors.primary);
  const light = tileMaterial(colors.card);

  const orbit = new Group();
  orbit.rotation.set(0.2, 0, -0.12);

  const tiles: Tile[] = iconTextures.map((texture, index) => {
    const icon = new Mesh(
      iconGeometry,
      new MeshBasicMaterial({
        map: texture,
        transparent: true,
        toneMapped: false,
      }),
    );
    icon.position.z = TILE.depth / 2 + TILE.bevel + SURFACE_GAP;

    const object = new Group();
    object.add(new Mesh(geometry, index % 2 === 0 ? accent : light), icon);
    object.scale.setScalar(0);
    orbit.add(object);

    return {
      object,
      angle: ORBIT.offset + (index / iconTextures.length) * Math.PI * 2,
      height: TILE_HEIGHTS[index % TILE_HEIGHTS.length],
      state: { spread: 0, scale: 0 },
    };
  });

  return { orbit, tiles };
}

function createShadow(colors: PhoneSceneColors) {
  const shadow = new Mesh(
    new PlaneGeometry(1.6, 1.6),
    new MeshBasicMaterial({
      map: createShadowTexture(colors.foreground),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -PHONE_HEIGHT / 2 - 0.15;
  return shadow;
}

function disposeScene(root: Object3D): void {
  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
    const materials: Material[] = Array.isArray(object.material)
      ? object.material
      : [object.material];
    materials.forEach((material) => {
      if ("map" in material && material.map instanceof Texture)
        material.map.dispose();
      material.dispose();
    });
  });
}

function buildScene(
  renderer: WebGLRenderer,
  options: PhoneSceneOptions,
  textures: { screen: Texture; icons: CanvasTexture[] },
): PhoneScene {
  const { stage, fallback, section, colors, compact } = options;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 2));
  renderer.toneMapping = NeutralToneMapping;
  const canvas = renderer.domElement;
  canvas.className = "pointer-events-none absolute inset-0 size-full opacity-0";
  canvas.setAttribute("aria-hidden", "true");

  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  [textures.screen, ...textures.icons].forEach((texture) => {
    texture.anisotropy = anisotropy;
  });

  const scene = new Scene();
  const environment = createEnvironment(renderer);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.9;

  const keyLight = new DirectionalLight(toColor(colors.card), 1.2);
  keyLight.position.set(2.5, 3.5, 4);
  scene.add(keyLight);

  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 50);
  camera.position.z =
    SCREEN_Z +
    VISIBLE_HEIGHT / 2 / Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));

  const phone = createPhone(colors, textures.screen, environment.texture);
  const { orbit, tiles } = createTiles(colors, textures.icons);
  const shadow = createShadow(colors);
  const rig = new Group();
  rig.add(phone, orbit);
  scene.add(rig, shadow);

  // Values the GSAP timelines animate; the render loop reads them each frame.
  // `turn` also gates the pointer lean, so the first frames match the static image.
  const motion = { turn: 0, idle: 0 };
  const scroll = { progress: 0 };
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

  const render = (time: number, deltaTime: number) => {
    const follow = 1 - Math.exp((-deltaTime / 1000) * 4);
    pointer.x += (pointer.targetX - pointer.x) * follow;
    pointer.y += (pointer.targetY - pointer.y) * follow;
    const lean = motion.turn;
    const exit = scroll.progress;
    const float = Math.sin(time * 1.1) * 0.06 * motion.idle;

    // The whole rig leans towards the pointer and lifts away on scroll.
    rig.rotation.set(
      pointer.y * 0.16 * lean - exit * 0.45,
      pointer.x * 0.3 * lean + exit * 0.8,
      0,
    );
    rig.position.y = exit * 0.8;
    rig.scale.setScalar(1 - exit * 0.15);

    phone.position.y = float;
    phone.rotation.set(
      0,
      PHONE.restingTurn * motion.turn +
        Math.sin(time * 0.5) * 0.05 * motion.idle,
      Math.sin(time * 0.7) * 0.02 * motion.idle,
    );

    orbit.position.set(pointer.x * 0.12 * lean, -pointer.y * 0.08 * lean, 0);
    tiles.forEach(({ object, angle, height, state }, index) => {
      const orbitAngle = angle + time * ORBIT.speed;
      const reach = state.spread * (1 + exit * 0.35);
      object.position.set(
        Math.cos(orbitAngle) * ORBIT.radiusX * reach,
        height * state.spread +
          Math.sin(time * 1.3 + index) * 0.05 * motion.idle,
        Math.sin(orbitAngle) * ORBIT.radiusZ * reach,
      );
      object.rotation.set(
        Math.cos(time * 0.8 + index) * 0.16 * motion.idle,
        Math.sin(time * 0.6 + index) * 0.3 * motion.idle,
        0,
      );
      object.scale.setScalar(state.scale * (1 - exit * 0.5));
    });

    shadow.material.opacity = (1 - exit) * (1 - float * 2);
    shadow.scale.setScalar(1 - float);
    renderer.render(scene, camera);
  };

  let running = false;
  const setRunning = (shouldRun: boolean) => {
    if (shouldRun === running) return;
    running = shouldRun;
    if (shouldRun) gsap.ticker.add(render);
    else gsap.ticker.remove(render);
  };
  // Render only while the hero is on screen.
  const visibility = new IntersectionObserver((entries) =>
    setRunning(entries.some((entry) => entry.isIntersecting)),
  );

  const resize = () => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);

  const onPointerMove = (event: PointerEvent) => {
    pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  let animations: gsap.Context | null = null;
  let destroyed = false;
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    setRunning(false);
    animations?.revert();
    visibility.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("webglcontextlost", destroy);
    disposeScene(scene);
    environment.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }

  // Everything is built: place the canvas and draw the first frame before
  // the cross-fade, so it never fades in empty.
  resize();
  stage.append(canvas);
  render(gsap.ticker.time, 0);
  visibility.observe(stage);
  resizeObserver.observe(stage);
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }
  // A lost GPU context brings the static image back.
  canvas.addEventListener("webglcontextlost", destroy);

  animations = gsap.context(() => {
    gsap
      .timeline()
      .to(canvas, { opacity: 1, duration: 0.4, ease: "power1.out" })
      .set(fallback, { autoAlpha: 0 })
      .to(motion, { turn: 1, duration: 1.8, ease: "expo.out" })
      .to(
        tiles.map(({ state }) => state),
        {
          spread: 1,
          scale: 1,
          duration: 1.3,
          ease: "back.out(1.6)",
          stagger: 0.08,
        },
        "<0.05",
      )
      .to(motion, { idle: 1, duration: 1.6, ease: "sine.inOut" }, "<0.4");

    gsap.to(scroll, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });
  });

  return { destroy };
}

export async function createPhoneScene(
  options: PhoneSceneOptions,
): Promise<PhoneScene | null> {
  const textures = await loadTextures(options);
  const disposeTextures = () =>
    [textures.screen, ...textures.icons].forEach((texture) =>
      texture.dispose(),
    );
  if (options.signal.aborted) {
    disposeTextures();
    return null;
  }

  // Throws when WebGL is unavailable; HeroPhone then keeps the static image.
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  try {
    return buildScene(renderer, options, textures);
  } catch (error) {
    disposeTextures();
    renderer.domElement.remove();
    renderer.dispose();
    renderer.forceContextLoss();
    throw error;
  }
}

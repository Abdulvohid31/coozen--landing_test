import { ArrowRight, BriefcaseBusiness, LayoutGrid } from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { IconTile } from "@/components/ui-costom/IconTile";
import { Reveal } from "@/components/ui-costom/Reveal";
import { Tilt } from "@/components/ui-costom/Tilt";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const DIRECTIONS = [
  { id: "services", href: "/services", icon: LayoutGrid, tone: "tile-accent" },
  {
    id: "performer",
    href: "/become-a-performer",
    icon: BriefcaseBusiness,
    tone: "tile-light",
  },
] as const;

export default function DirectionsSection() {
  const t = useTranslations("home.directions");

  return (
    <section id="directions">
      <Container className="py-6 md:py-12">
        <Reveal as="ul" stagger className="grid gap-4 md:grid-cols-2 md:gap-6">
          {DIRECTIONS.map(({ id, href, icon: Icon, tone }) => (
            <li key={id}>
              <Tilt>
                <Link
                  href={href}
                  data-icon-host
                  className="group relative isolate flex h-full flex-wrap items-center gap-4 overflow-hidden sm:flex-nowrap sm:gap-6 rounded-xl border border-border bg-card p-6 transition-[border-color,box-shadow] hover:border-primary hover:shadow-lg focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges opacity-0 transition-opacity group-hover:opacity-100"
                  />
                  <IconTile
                    className={cn(
                      "flex size-14 shrink-0 items-center justify-center transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 md:size-20",
                      tone,
                    )}
                  >
                    <Icon className="size-7 md:size-10" />
                  </IconTile>
                  <span className="order-last flex min-w-0 basis-full flex-col gap-2 sm:order-none sm:basis-auto sm:flex-1">
                    <h2 className="font-days-one text-2xl text-foreground md:text-3xl">
                      {t(`${id}.title`)}
                    </h2>
                    <span className="text-muted-foreground">
                      {t(`${id}.description`)}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="ml-auto size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1 sm:ml-0"
                  />
                </Link>
              </Tilt>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

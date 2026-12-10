import { useTranslations } from "next-intl";

import VideoFacade from "@/components/card/VideoFacade";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { VIDEOS, videoTitleKey } from "@/lib/content/videos";

export default function VideosSection() {
  const t = useTranslations();

  if (VIDEOS.length === 0) return null;

  return (
    <section id="videos">
      <Container className="py-10 md:py-16">
        <Reveal>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((video) => {
              const title = t(videoTitleKey(video.id));

              return (
                <li key={video.id} className="flex flex-col gap-4">
                  <VideoFacade
                    src={video.src}
                    poster={video.poster}
                    captions={video.captions}
                    title={title}
                    playLabel={t("home.videos.play", { title })}
                  />
                  <h2 className="text-lg font-semibold text-foreground">
                    {title}
                  </h2>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import raeumeSpielregal from "@/assets/raeume-spielregal.jpg";
import raeumeBad from "@/assets/raeume-bad.jpg";
import raeumeGruppenraum from "@/assets/raeume-gruppenraum.jpg";
import raeumeSchlafraum from "@/assets/raeume-schlafraum.jpg";
import raeumeGartenblick from "@/assets/raeume-gartenblick.jpg";

export const Route = createFileRoute("/raeume")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Räume — MOMO Kleinkindergarten Remseck" },
      {
        name: "description",
        content:
          "Räume und Gestaltung im MOMO Kleinkindergarten in Remseck am Neckar: eine geborgene Umgebung für Kinder von 1-3 Jahren.",
      },
      { property: "og:title", content: "Räume — MOMO Kleinkindergarten Remseck" },
      {
        property: "og:description",
        content: "Räume im MOMO Kleinkindergarten, Mozartstraße 4, Remseck am Neckar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.momo-kleinkindergarten.com/raeume" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.momo-kleinkindergarten.com/raeume" }],
  }),
  component: Raeume,
});

type Slide =
  { type: "photo"; src: string; alt: string; href: string } | { type: "text"; text: string };

const slides: Slide[] = [
  {
    type: "photo",
    src: raeumeSpielregal,
    alt: "Kind spielt an der Holz-Kinderküche mit rosa Stoffdach",
    href: "https://www.instagram.com/p/DgNPP9vkXuD/",
  },
  {
    type: "text",
    text: "Unser Spielmaterial ist fast ausschließlich aus Holz und Naturmaterialien, inspiriert von Montessori und Waldorf, mit zauberhaftem Spielzeug von Grimms und Ostheimer.",
  },
  {
    type: "photo",
    src: raeumeBad,
    alt: "Badezimmer mit zwei Waschbecken und Holzregalen",
    href: "https://www.instagram.com/p/DgNOw-qRin_/",
  },
  {
    type: "photo",
    src: raeumeGruppenraum,
    alt: "Gruppenraum mit Vorhang, Rattansessel und Kindertischen",
    href: "https://www.instagram.com/p/DgNO8nIRnzW/",
  },
  {
    type: "text",
    text: "Weiches, warmes Licht statt kalter Lampen schenkt Geborgenheit. Jedes Kind hat sein eigenes kleines Himmelbett zum Träumen, dazu gemütliche Kuschelecken zum Entdecken.",
  },
  {
    type: "photo",
    src: raeumeSchlafraum,
    alt: "Schlafraum mit drei Betten und roten Baldachinen",
    href: "https://www.instagram.com/p/DgNOjsBRtHt/",
  },
  {
    type: "text",
    text: "Unser Garten ist ein kleines Abenteuerreich: ein Ort zum Buddeln, Rutschen und Klettern, mit einer Matschküche und einem Barfußweg für die Sinne.",
  },
  {
    type: "photo",
    src: raeumeGartenblick,
    alt: "Heller Raum mit Blick in den Garten",
    href: "https://www.instagram.com/momo.kleinkindergarten/",
  },
];

function Raeume() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <main className="min-h-screen pb-6">
      <SiteHeader showSlogan hideTagline />
      <section className="mx-auto max-w-xl px-6 pt-8 text-bordeaux sm:px-10 sm:pt-8 md:px-14">
        <h2 className="text-center font-display text-base font-normal tracking-[0.04em] sm:text-base md:text-base">
          Räume, die mit euren Kindern wachsen
        </h2>

        <div className="mt-8">
          <Carousel setApi={setApi} className="mx-auto max-w-xs">
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  {slide.type === "photo" ? (
                    <a
                      href={slide.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block aspect-[3/4] overflow-hidden rounded-2xl transition-opacity hover:opacity-90"
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </a>
                  ) : (
                    <div className="flex aspect-[3/4] w-full items-center justify-center rounded-2xl bg-[#f3e9da] px-6 text-center">
                      <p className="text-sm leading-relaxed">{slide.text}</p>
                    </div>
                  )}
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 top-1/2 h-8 w-8 -translate-y-1/2 border-none bg-white/80 text-bordeaux hover:bg-white" />
            <CarouselNext className="right-2 top-1/2 h-8 w-8 -translate-y-1/2 border-none bg-white/80 text-bordeaux hover:bg-white" />
          </Carousel>

          <div className="mt-3 flex justify-center gap-1.5">
            {slides.map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-colors",
                  index === current ? "bg-bordeaux" : "bg-bordeaux/25",
                )}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 text-justify text-sm leading-relaxed sm:text-sm sm:leading-relaxed md:text-sm md:leading-relaxed">
          <p>
            Unsere Räume sind lebendig und dürfen sich immer wieder verändern, sie wachsen mit euren
            Kindern mit. Wir haben bewusst auf Holzmöbel und Naturmaterialien gesetzt, die sich warm
            und vertraut anfühlen. Bei der Farbwahl war uns wichtig, dass sie die Kinder beruhigt
            und ihnen Geborgenheit schenkt, statt sie zu überreizen. So verstehen wir unsere Räume:
            nicht starr, sondern wandelbar, immer bereit, sich den Bedürfnissen eurer Kinder
            anzupassen.
          </p>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-bordeaux/60">
          <span>Mehr Einblicke gibt es auf</span>
          <a
            href="https://www.instagram.com/momo.kleinkindergarten/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline underline-offset-4"
          >
            <Instagram size={14} strokeWidth={1.75} />
            Instagram
          </a>
        </p>
      </section>
    </main>
  );
}

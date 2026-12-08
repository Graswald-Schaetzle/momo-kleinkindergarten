import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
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

        <div className="mt-6 flex flex-col items-center gap-1">
          <p className="text-xs font-bold text-bordeaux sm:text-sm">Folgt uns auf Instagram</p>
          <a
            href="https://instagram.com/momo.kleinkindergarten"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MOMO Kleinkindergarten auf Instagram"
            className="text-bordeaux transition-colors hover:opacity-70"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 sm:h-7 sm:w-7"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  );
}

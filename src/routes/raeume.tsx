import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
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

const fotos = [
  {
    src: raeumeSpielregal,
    alt: "Kind spielt an der Holz-Kinderküche mit rosa Stoffdach",
    href: "https://www.instagram.com/p/DgNPP9vkXuD/",
  },
  {
    src: raeumeBad,
    alt: "Badezimmer mit zwei Waschbecken und Holzregalen",
    href: "https://www.instagram.com/p/DgNOw-qRin_/",
  },
  {
    src: raeumeGruppenraum,
    alt: "Gruppenraum mit Vorhang, Rattansessel und Kindertischen",
    href: "https://www.instagram.com/p/DgNO8nIRnzW/",
  },
  {
    src: raeumeSchlafraum,
    alt: "Schlafraum mit drei Betten und roten Baldachinen",
    href: "https://www.instagram.com/p/DgNOjsBRtHt/",
  },
  {
    src: raeumeGartenblick,
    alt: "Heller Raum mit Blick in den Garten",
    href: "https://www.instagram.com/momo.kleinkindergarten/",
  },
];

function Raeume() {
  return (
    <main className="min-h-screen pb-6">
      <SiteHeader showSlogan hideTagline />
      <section className="mx-auto max-w-xl px-6 pt-8 text-bordeaux sm:px-10 sm:pt-8 md:px-14">
        <h2 className="text-center font-display text-base font-normal tracking-[0.04em] sm:text-base md:text-base">
          Räume, die mit euren Kindern wachsen
        </h2>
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

        <div className="mt-8 space-y-4 sm:space-y-4">
          {fotos.map((foto) => (
            <a
              key={foto.href + foto.alt}
              href={foto.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-2xl transition-opacity hover:opacity-90"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                className="block w-full object-cover"
              />
            </a>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-bordeaux/60">
          Mehr Einblicke gibt es auf{" "}
          <a
            href="https://www.instagram.com/momo.kleinkindergarten/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Instagram
          </a>
          .
        </p>
      </section>
    </main>
  );
}

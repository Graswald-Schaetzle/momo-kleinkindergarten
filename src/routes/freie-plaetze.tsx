import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import zeichnungKindBlume from "@/assets/zeichnung-kind-blume.webp";

export const Route = createFileRoute("/freie-plaetze")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Freie Plätze — MOMO Kleinkindergarten Remseck" },
      {
        name: "description",
        content:
          "Freie Plätze im MOMO Kleinkindergarten Remseck mit Eingewöhnungsstart im März, April oder Mai 2027. So läuft die Bewerbung bei uns ab.",
      },
      { property: "og:title", content: "Freie Plätze — MOMO Kleinkindergarten Remseck" },
      {
        property: "og:description",
        content: "Freie Plätze im MOMO Kleinkindergarten, Mozartstraße 4, Remseck am Neckar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.momo-kleinkindergarten.com/freie-plaetze" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.momo-kleinkindergarten.com/freie-plaetze" }],
  }),
  component: FreiePlaetze,
});

const schritte: string[] = [
  "Schreibt uns eine E-Mail mit dem Geburtsdatum eures Kindes und eurem gewünschten Eingewöhnungsbeginn.",
  "Wir melden uns bei euch zurück und vereinbaren gemeinsam einen Kennenlerntermin, bei dem ihr uns und unsere Räumlichkeiten in Ruhe kennenlernen könnt.",
  "Wenn es für beide Seiten passt, bekommt ihr euren Vertrag zugeschickt. Sobald ihr ihn unterschrieben an uns zurückgeschickt habt, ist euer Platz bei uns sicher.",
  "Es folgt das Eingewöhnungsgespräch, in dem wir alles Weitere gemeinsam besprechen.",
  "Und dann startet eure Eingewöhnung.",
];

function FreiePlaetze() {
  return (
    <main className="min-h-screen pb-32">
      <SiteHeader showSlogan hideTagline />

      <section className="mx-auto max-w-xl px-6 pt-12 text-bordeaux sm:px-10 md:px-14">
        <h1 className="text-center font-display text-xl font-normal leading-snug tracking-[0.04em] sm:text-xl md:text-xl">
          Bei uns ist noch Platz für euch
        </h1>

        <style>{`
          @keyframes momo-hop {
            0%   { transform: translateY(0) rotate(-1deg); }
            10%  { transform: translateY(2px) rotate(-2deg) scaleY(0.97); }
            28%  { transform: translateY(-17px) rotate(2deg); }
            50%  { transform: translateY(0) rotate(0deg); }
            60%  { transform: translateY(2px) rotate(2deg) scaleY(0.97); }
            78%  { transform: translateY(-12px) rotate(-2deg); }
            100% { transform: translateY(0) rotate(-1deg); }
          }
          .momo-hop {
            transform-origin: bottom center;
            animation: momo-hop 1.3s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .momo-hop { animation: none; }
          }
        `}</style>

        <div className="mt-6 space-y-6 text-justify text-sm leading-relaxed sm:space-y-4 sm:text-sm sm:leading-relaxed md:text-sm md:leading-relaxed">
          <p>
            Aktuell haben wir noch drei freie Plätze, mit Eingewöhnungsstart im März, April oder Mai
            2027. Wenn ihr für euer Kind einen Ort sucht, der sich warm, geborgen und familiär
            anfühlt, freuen wir uns sehr, von euch zu hören.
          </p>

          <p>
            Wir sind ein freier, von der Gemeinde unabhängiger Träger. Eure Anmeldung läuft deshalb
            ausschließlich direkt über uns, nicht über das Anmeldeportal der Gemeinde.
          </p>

          <img
            src={zeichnungKindBlume}
            alt="Aquarellzeichnung eines Kindes, das vor Freude mit einer großen gelben Blume hüpft"
            loading="lazy"
            className="momo-hop mx-auto w-40 select-none sm:w-36"
          />

          <h2 className="text-center font-display text-base font-normal tracking-[0.04em] sm:text-base md:text-base">
            So läuft die Bewerbung bei uns ab
          </h2>

          <ol className="space-y-3 text-left">
            {schritte.map((text, index) => (
              <li key={text.slice(0, 24)} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bordeaux/40 font-display text-sm font-bold">
                  {index + 1}
                </span>
                <span className="pt-0.5">
                  {index === 0 && (
                    <>
                      Schreibt uns eine E-Mail an{" "}
                      <a
                        href="mailto:leitung@momo-kleinkindergarten.com"
                        className="underline underline-offset-4"
                      >
                        leitung@momo-kleinkindergarten.com
                      </a>
                      , mit dem Geburtsdatum eures Kindes und eurem gewünschten Eingewöhnungsbeginn.
                    </>
                  )}
                  {index === 1 && (
                    <>
                      {text} Habt ihr danach weiterhin Interesse, lasst ihr uns einfach das{" "}
                      <a
                        href="/dokumente/anmeldebogen.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4"
                      >
                        ausgefüllte Anmeldeformular
                      </a>{" "}
                      zukommen.
                    </>
                  )}
                  {index !== 0 && index !== 1 && text}
                </span>
              </li>
            ))}
          </ol>

          <p>Wir freuen uns darauf, euch und euer Kind kennenzulernen!</p>
        </div>

        <div className="mt-8 space-y-2 border-t border-bordeaux/20 pt-6">
          <p className="text-sm font-bold sm:text-sm">Zum Nachlesen</p>
          <ul className="space-y-1 text-sm sm:text-sm">
            <li>
              <a
                href="/dokumente/eingewoehnung.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Eingewöhnungsformular (PDF)
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

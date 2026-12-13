import { Link } from "react-router-dom";
import { spanningsniveausFaqs as faqs } from "@/data/seoFaqs.mjs";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/terrevolt/Header";
import { StickySubnav } from "@/components/terrevolt/StickySubnav";
import { Footer } from "@/components/terrevolt/Footer";
import { Reveal } from "@/components/terrevolt/Reveal";
import { usePageMeta } from "../../hooks/usePageMeta";
import { SITE_URL } from "@/config/company";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

type Row = {
  niveau: string;
  spanning: string;
  gebruik: string;
  norm: string;
  bevoegdheid: string;
};

const rows: Row[] = [
  {
    niveau: "Laagspanning (LS)",
    spanning: "Tot en met 1.000 V wisselspanning of 1.500 V gelijkspanning",
    gebruik: "Woningen, winkels, kantoren, kleine bedrijven; 230/400 V",
    norm: "NEN 1010 (aanleg), NEN 3140 (bedrijfsvoering)",
    bevoegdheid: "BEI BLS binnen netbeheeromgevingen",
  },
  {
    niveau: "Middenspanning (MS)",
    spanning: "Netbenaming boven LS; in Nederland vooral 10 kV en 20 kV",
    gebruik: "Wijkstations, bedrijventerreinen, industrie, datacenters, laadpleinen",
    norm: "NEN 3840 (bedrijfsvoering boven de normatieve HS-grens)",
    bevoegdheid: "BEI BHS binnen netbeheeromgevingen",
  },
  {
    niveau: "Hoogspanning (HS)",
    spanning: "Normatief boven 1.000 V AC of 1.500 V DC; in nettaal vaak 110 kV en hoger",
    gebruik: "Landelijk en regionaal transport, onderstations en koppelstations",
    norm: "NEN 3840, aanvullende netbeheerdervoorschriften",
    bevoegdheid: "BEI BHS met een aanwijzing passend bij het werk",
  },
];

const Spanningsniveaus = () => {
  usePageMeta({
    title: "Verschil laag-, midden- en hoogspanning | TerreVolt",
    description:
      "Wat is het verschil tussen LS, MS en HS? Bekijk de spanningsniveaus, toepassingen en regels overzichtelijk naast elkaar, met uitleg uit de praktijk.",
    canonical: "/kennis/laagspanning-middenspanning-hoogspanning",
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Wat is het verschil tussen laagspanning, middenspanning en hoogspanning?",
        description:
          "Wat is het verschil tussen LS, MS en HS? Bekijk de spanningsniveaus, toepassingen en regels overzichtelijk naast elkaar, met uitleg uit de praktijk.",
        inLanguage: "nl-NL",
        datePublished: "2026-08-24",
        dateModified: "2026-12-13",
        mainEntityOfPage: `${SITE_URL}/kennis/laagspanning-middenspanning-hoogspanning`,
        author: { "@type": "Organization", name: "TerreVolt" },
        publisher: {
          "@type": "Organization",
          name: "TerreVolt",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/og-image.jpg` },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Laagspanning vs middenspanning vs hoogspanning",
            item: `${SITE_URL}/kennis/laagspanning-middenspanning-hoogspanning`,
          },
        ],
      },
    ],
  });

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header />

      <main id="main-content" className="pt-20 sm:pt-24">
        <section className="bg-[#0d3b2e]">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9ed42e]">Kennisbank</p>
            <h1
              className="mt-4 font-semibold leading-tight text-white"
              style={{ fontSize: "clamp(1.8rem, 5.5vw, 3rem)" }}
            >
              Wat is het verschil tussen laagspanning, middenspanning en hoogspanning?
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Het korte antwoord: laagspanning gaat normatief tot en met 1.000 V wisselspanning of 1.500 V
              gelijkspanning. Hoogspanning ligt daarboven. Middenspanning is vooral een gangbare netbenaming voor
              distributieniveaus zoals 10 kV en 20 kV, niet een afwijkende normatieve categorie.
            </p>
          </div>
        </section>

        <StickySubnav
          ariaLabel="Paginanavigatie Kennisbank"
          items={[
            { label: "Vergelijking", href: "#vergelijking" },
            { label: "Directe antwoorden", href: "#directe-antwoorden" },
            { label: "Toepassingen", href: "#toepassingen" },
            { label: "Waarom", href: "#waarom" },
            { label: "Bevoegdheden", href: "#bevoegdheden" },
            { label: "FAQ", href: "#faq" },
          ]}
        />


        <div className="mx-auto max-w-4xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
          <Reveal>
            <section id="vergelijking" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">De drie niveaus vergeleken</h2>

              {/* Tabel op desktop */}
              <div className="mt-6 hidden overflow-hidden rounded-2xl border border-gray-200 bg-white md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#0d3b2e] text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Niveau</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Spanning</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Waar je het tegenkomt</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Norm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.niveau} className="border-t border-gray-200 align-top text-[#0d3b2e]/85">
                        <th scope="row" className="px-4 py-3 font-semibold text-[#0d3b2e]">{r.niveau}</th>
                        <td className="px-4 py-3">{r.spanning}</td>
                        <td className="px-4 py-3">{r.gebruik}</td>
                        <td className="px-4 py-3">{r.norm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Kaarten op mobiel */}
              <div className="mt-6 grid gap-4 md:hidden">
                {rows.map((r) => (
                  <div key={r.niveau} className="rounded-2xl border border-gray-200 bg-white p-5">
                    <h3 className="text-base font-semibold text-[#0d3b2e]">{r.niveau}</h3>
                    <dl className="mt-3 space-y-2 text-sm text-[#0d3b2e]/85">
                      <div><dt className="font-medium text-[#0d3b2e]">Spanning</dt><dd>{r.spanning}</dd></div>
                      <div><dt className="font-medium text-[#0d3b2e]">Waar je het tegenkomt</dt><dd>{r.gebruik}</dd></div>
                      <div><dt className="font-medium text-[#0d3b2e]">Norm</dt><dd>{r.norm}</dd></div>
                      <div><dt className="font-medium text-[#0d3b2e]">Bevoegdheid</dt><dd>{r.bevoegdheid}</dd></div>
                    </dl>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#f0f7e6] p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#0d3b2e]">Netbenaming is niet hetzelfde als de normatieve grens</h3>
                <p className="mt-3 leading-relaxed text-[#0d3b2e]/85">
                  In het dagelijkse nettaal wordt laagspanning gebruikt voor woningen en eindgebruikers, middenspanning
                  voor regionale distributie en hoogspanning voor de grotere transportnetten. NEN hanteert voor
                  hoogspanningsinstallaties daarnaast een normatieve grens van meer dan 1.000 V wisselspanning of meer
                  dan 1.500 V gelijkspanning. Een middenspanningsinstallatie kan daarom normatief onder hoogspanning
                  vallen. Circa 50 kV is geen universele harde scheiding tussen midden- en hoogspanning.
                </p>
                <a
                  href="https://www.nen.nl/elektrotechniek/werkvoorschriften/hoogspanningsinstallaties"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center font-medium text-[#0d3b2e] underline underline-offset-4"
                >
                  Lees de toelichting van NEN op hoogspanningsinstallaties
                </a>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section id="directe-antwoorden" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Directe antwoorden over spanningsniveaus</h2>
              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#0d3b2e]">Wat is laagspanning?</h3>
                  <p className="mt-2 leading-relaxed text-[#0d3b2e]/85">
                    Laagspanning is de categorie tot en met 1.000 V wisselspanning (AC) of 1.500 V gelijkspanning (DC).
                    De bekende 230/400 V-installatie in een woning is wisselspanning en valt binnen laagspanning.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0d3b2e]">Tot welke spanning spreken we over laagspanningsinstallaties?</h3>
                  <p className="mt-2 leading-relaxed text-[#0d3b2e]/85">
                    Tot en met 1.000 V AC of 1.500 V DC. Die grenzen horen bij elkaar maar gelden voor verschillende
                    stroomsoorten; AC en DC zijn dus niet onderling uitwisselbaar in de vergelijking.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0d3b2e]">Hoeveel volt is hoogspanning?</h3>
                  <p className="mt-2 leading-relaxed text-[#0d3b2e]/85">
                    Normatief is dat meer dan 1.000 V AC of meer dan 1.500 V DC. In de praktijk bedoelen mensen met een
                    hoogspanningsnet vaak transportniveaus zoals 110 kV of 380 kV. Die netbenaming en de normatieve
                    definitie bestaan naast elkaar.
                  </p>
                </div>
                <p className="rounded-xl border border-gray-200 bg-white p-5 leading-relaxed text-[#0d3b2e]/85">
                  <strong className="text-[#0d3b2e]">Wat betekent kV?</strong> Eén kilovolt (kV) is 1.000 volt. Een net van
                  10 kV werkt dus op 10.000 volt. De afkorting zegt op zichzelf niet of het om AC of DC gaat.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section id="toepassingen" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Drie toepassingen als illustratie</h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Deze algemene voorbeelden helpen de niveaus te plaatsen; het zijn geen beschrijvingen van uitgevoerde TerreVolt-projecten.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="text-base font-semibold text-[#0d3b2e]">Woning: 230/400 V</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0d3b2e]/80">
                    Een woning gebruikt doorgaans laagspanning voor verlichting, stopcontacten en apparatuur. Bekijk wat <Link to="/diensten/huisaansluitingen" data-cta="Voorbeeld huisaansluitingen" data-source-page="/kennis/laagspanning-middenspanning-hoogspanning" data-service="huisaansluitingen" data-cta-location="toepassingen" className="font-medium underline underline-offset-4">huisaansluitingen</Link> inhouden.
                  </p>
                </article>
                <article className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="text-base font-semibold text-[#0d3b2e]">Bedrijf of wijkstation: 10/20 kV</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0d3b2e]/80">
                    Middenspanning kan een bedrijf of station voeden, waarna een transformator laagspanning maakt. Lees over <Link to="/diensten/stationsrenovatie" data-cta="Voorbeeld stationsrenovatie" data-source-page="/kennis/laagspanning-middenspanning-hoogspanning" data-service="stationsrenovatie" data-cta-location="toepassingen" className="font-medium underline underline-offset-4">stationsrenovatie</Link> en <Link to="/diensten/ls-ms-netmontage" data-cta="Voorbeeld LS/MS-netmontage" data-source-page="/kennis/laagspanning-middenspanning-hoogspanning" data-service="ls-ms-netmontage" data-cta-location="toepassingen" className="font-medium underline underline-offset-4">LS/MS-netmontage</Link>.
                  </p>
                </article>
                <article className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="text-base font-semibold text-[#0d3b2e]">Transportnet: hoge kV-niveaus</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0d3b2e]/80">
                    Transportnetten verplaatsen grote vermogens over langere afstanden op niveaus zoals 110 kV en hoger. De exacte inrichting en voorschriften verschillen per net en beheerder.
                  </p>
                </article>
              </div>
              <p className="mt-5 leading-relaxed text-[#0d3b2e]/85">
                Wilt u weten hoe een middenspanningsaanvraag verloopt? Lees de uitgebreide uitleg over een <Link to="/kennis/middenspanning#aansluiting-aanvragen" data-cta="Middenspanningsaansluiting aanvragen" data-source-page="/kennis/laagspanning-middenspanning-hoogspanning" data-service="middenspanningsaansluiting" data-cta-location="toepassingen" className="font-medium underline underline-offset-4">middenspanningsaansluiting aanvragen</Link>.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section id="waarom" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Waarom bestaan er meerdere niveaus?</h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Bij een hogere spanning is voor hetzelfde vermogen minder stroom nodig, en transportverliezen nemen
                kwadratisch toe met de stroom. Daarom wordt energie op hoogspanning over lange afstanden getransporteerd,
                op middenspanning regionaal verdeeld en pas vlak bij de eindgebruiker naar laagspanning getransformeerd.
                Elk niveau kent eigen installaties: hoogspanningsstations, MS-ringnetten met RMU's en wijkstations, en
                laagspanningsverdeling tot in de meterkast.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {[
                  "380/220 kV: landelijk transportnet",
                  "150/110 kV: regionaal transport naar onderstations",
                  "20/10 kV: distributie naar wijken en bedrijven",
                  "400/230 V: eindgebruikers en meterkasten",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#0d3b2e]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#0d3b2e]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section id="bevoegdheden" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Normen en bevoegdheden per niveau</h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Voor het aanleggen van laagspanningsinstallaties geldt NEN 1010; voor bedrijfsvoering NEN 3140.
                Boven 1.000 V AC of 1.500 V DC geldt NEN 3840. Binnen netbeheeromgevingen werkt TerreVolt volgens de
                BEI BLS (laagspanning) en BEI BHS (midden- en hoogspanning), met rollen als WV, AVP, VP, VOP en PL.
                Welke aanwijzing nodig is, wordt per persoon, werkgever en opdracht vastgesteld.
              </p>
              <p className="mt-3 leading-relaxed text-[#0d3b2e]/85">
                Achtergrond en onze certificeringen staan op{" "}
                <Link to="/veiligheid" className="font-medium underline underline-offset-4">Veiligheid</Link>.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section id="faq" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Veelgestelde vragen</h2>
              <Accordion type="single" collapsible className="mt-6">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`faq-${i}`}>
                    <AccordionTrigger className="min-h-[56px] text-left text-[#0d3b2e]">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-[#0d3b2e]/80">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-2xl bg-[#0d3b2e] p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white sm:text-2xl">Een LS/MS-project bespreken?</h2>
              <p className="mt-3 max-w-2xl text-white/85">
                Beschrijf de locatie, installatie, werkzaamheden en planning. TerreVolt kan dan beoordelen welke montage,
                stationsrenovatie, schakelwerkzaamheden, aarding of metingen bij uw projectvraag passen.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact?type=LS%2FMS%20Netmontage&intent=project"
                  data-cta="Bespreek uw LS/MS-project"
                  data-source-page="/kennis/laagspanning-middenspanning-hoogspanning"
                  data-service="ls-ms-project"
                  data-cta-location="eind-cta"
                  className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-[#9ed42e] px-7 font-medium text-[#0d3b2e] transition-colors hover:bg-[#8cc022]"
                >
                  Bespreek uw LS/MS-project
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </Link>
                <p className="mt-5 text-sm text-white/80">
                  Werken aan LS/MS in loondienst? <Link to="/werken-bij" className="font-medium text-white underline underline-offset-4">Bekijk de vacatures voor elektromonteurs</Link>.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <nav aria-label="Gerelateerde pagina's" className="border-t border-gray-200 pt-8">
              <h2 className="text-lg font-semibold text-[#0d3b2e]">Lees verder</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {[
                  { to: "/kennis/middenspanning", label: "Middenspanning: uitleg en aansluiting aanvragen" },
                  { to: "/diensten/ls-ms-netmontage", label: "LS/MS-netmontage" },
                  { to: "/diensten/schakelwerk", label: "Schakelwerk LS/MS" },
                  { to: "/aarding", label: "Aarding aanleggen en meten" },
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-[44px] items-center text-[#0d3b2e] underline underline-offset-4 hover:text-[#0d3b2e]/70">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Spanningsniveaus;

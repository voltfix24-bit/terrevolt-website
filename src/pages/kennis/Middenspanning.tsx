import { Link } from "react-router-dom";
import { middenspanningFaqs as faqs } from "@/data/seoFaqs.mjs";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Header } from "@/components/terrevolt/Header";
import { StickySubnav } from "@/components/terrevolt/StickySubnav";
import { Footer } from "@/components/terrevolt/Footer";
import { Reveal } from "@/components/terrevolt/Reveal";
import { usePageMeta } from "../../hooks/usePageMeta";
import { SITE_URL } from "@/config/company";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

const toepassingen = [
  "Bedrijventerreinen en productielocaties met zware machines",
  "Datacenters en serverruimtes met redundante voeding",
  "Zorginstellingen, zwembaden en grote publieksgebouwen",
  "Glastuinbouw, koelhuizen en agrarische bedrijven",
  "Laadpleinen en snelladers voor elektrisch vervoer",
  "Zon- en windparken die terugleveren op het net",
];

const werkzaamheden = [
  { t: "MS-kabelmontage", d: "Eindsluitingen, verbindingsmoffen en kabelinvoer volgens fabrikantvoorschrift en werkplan.", to: "/diensten/ls-ms-netmontage", link: "Bekijk LS/MS-netmontage", service: "ls-ms-netmontage" },
  { t: "Stations en RMU's", d: "Plaatsen, aansluiten en renoveren van MS-schakelinstallaties en transformatorstations.", to: "/diensten/stationsrenovatie", link: "Bekijk stationsrenovatie", service: "stationsrenovatie" },
  { t: "Schakelwerk", d: "Vrijschakelen, veiligstellen, aarden en kortsluiten binnen bevoegdheid en bedieningsplan.", to: "/diensten/schakelwerk", link: "Bekijk schakelwerk", service: "schakelwerk" },
  { t: "Aarding", d: "Aardelektroden, potentiaalvereffening en aardverspreidingsweerstand meten en rapporteren.", to: "/aarding", link: "Bekijk aarding en metingen", service: "aarding" },
  { t: "Meten en beproeven", d: "Isolatiemetingen, VLF-beproeving, foutlokalisatie en meetrapportage bij oplevering.", to: "/diensten/meten-en-beproeven", link: "Bekijk meten en beproeven", service: "meten-en-beproeven" },
];

const CONTACT_URL = "/contact?type=LS%2FMS%20Netmontage&intent=project";

const aansluitStappen = [
  {
    title: "Inventariseer de vermogensbehoefte",
    text: "Breng met een installateur of adviseur de verwachte afname, teruglevering, bestaande aansluiting en toekomstige uitbreidingen in kaart. Zo wordt duidelijk welke capaciteit u wilt aanvragen.",
  },
  {
    title: "Dien de aanvraag bij uw netbeheerder in",
    text: "Gebruik de geldende aanvraagroute van de netbeheerder op uw locatie en lever de gevraagde gegevens en documenten aan. De aanvraag gaat om de netaansluiting en transportcapaciteit.",
  },
  {
    title: "Laat voorwaarden en planning beoordelen",
    text: "De netbeheerder beoordeelt de netcapaciteit en verstrekt informatie over offerte, aansluitvoorwaarden en planning. Beschikbaarheid en doorlooptijd zijn dus niet vooraf gegarandeerd.",
  },
  {
    title: "Stem de technische inrichting af",
    text: "Leg met de betrokken partijen het overdrachtspunt en de taakverdeling vast. Stem de ruimte, RMU of schakelinstallatie, transformator, LS-verdeling, aarding en het kabeltracé op het project af.",
  },
  {
    title: "Voer uit, meet en lever op",
    text: "Montage, schakelwerkzaamheden, metingen en oplevering volgen de overeengekomen opdracht, werkplannen en verantwoordelijkheden. De oplevering wordt vastgelegd in de afgesproken projectdocumenten.",
  },
];

const projectChecklist = [
  "Projectlocatie en contactgegevens van de betrokken partijen",
  "Benodigd vermogen, afname en teruglevering, voor zover bekend",
  "Bestaande of nieuwe aansluiting en gegevens van de eigen netbeheerder",
  "Beschikbare tekeningen, werkpakket, installatiegegevens en netbeheerderdocumenten",
  "Gewenste planning, oplevermoment en bekende randvoorwaarden op locatie",
];

const Middenspanning = () => {
  usePageMeta({
    title: "Middenspanning: aansluiting en uitleg | TerreVolt",
    description:
      "Wanneer is een middenspanningsaansluiting nodig? Lees hoe een MS-installatie werkt en wat komt kijken bij montage, veiligheid en uitvoering.",
    canonical: "/kennis/middenspanning",
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Middenspanning: uitleg en aansluiting aanvragen",
        description:
          "Wanneer is een middenspanningsaansluiting nodig? Lees hoe een MS-installatie werkt en wat komt kijken bij montage, veiligheid en uitvoering.",
        inLanguage: "nl-NL",
        datePublished: "2026-08-24",
        dateModified: "2026-12-13",
        mainEntityOfPage: `${SITE_URL}/kennis/middenspanning`,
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
          { "@type": "ListItem", position: 2, name: "Kennis", item: `${SITE_URL}/kennis/middenspanning` },
          { "@type": "ListItem", position: 3, name: "Middenspanning", item: `${SITE_URL}/kennis/middenspanning` },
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
              Middenspanning: uitleg en aansluiting aanvragen
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Middenspanning is een gangbare netbenaming voor distributienetten van onder meer 10 kV en 20 kV. Of een
              middenspanningsaansluiting bij uw project past, hangt af van uw afname, teruglevering en bestaande situatie.
              De netbeheerder beoordeelt de aanvraag, netcapaciteit en aansluitvoorwaarden.
            </p>
          </div>
        </section>

        <StickySubnav
          ariaLabel="Paginanavigatie Kennisbank"
          items={[
            { label: "Wat is het", href: "#wat-is-het" },
            { label: "Wanneer", href: "#wanneer" },
            { label: "Aansluiting aanvragen", href: "#aansluiting-aanvragen" },
            { label: "Werkzaamheden", href: "#werkzaamheden" },
            { label: "Veiligheid", href: "#veiligheid" },
            { label: "FAQ", href: "#faq" },
          ]}
        />


        <div className="mx-auto max-w-4xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
          <Reveal>
            <section id="wat-is-het" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Wat is middenspanning precies?</h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Het Nederlandse elektriciteitsnet werkt met verschillende spanningsniveaus. Hoogspanning transporteert
                energie over lange afstanden, middenspanning distribueert die energie regionaal naar wijken en
                bedrijventerreinen, en laagspanning brengt de energie tot in de meterkast. Middenspanning is de laag
                daartussen: krachtig genoeg om grote afnemers te voeden, compact genoeg om in een wijkstation of MS-ruimte
                te passen.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {[
                  "Laagspanning (LS): tot en met 1.000 V AC of 1.500 V DC",
                  "Middenspanning (MS): netbenaming voor onder meer 10 kV en 20 kV",
                  "Hoogspanning (HS): normatief boven 1.000 V AC of 1.500 V DC",
                  "Transformatorstation: zet MS om naar LS voor eindgebruikers",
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
            <section id="wanneer" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">
                Wanneer heb je een middenspanningsaansluiting nodig?
              </h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Bij een grote afname of teruglevering kan een middenspanningsaansluiting aan de orde komen. De eigen
                netbeheerder beoordeelt de gevraagde capaciteit, het beschikbare net en de aansluitvoorwaarden. Er is geen
                universele grens zoals 3x630 A die voor iedere aanvraag het antwoord bepaalt. De verantwoordelijkheden
                rond overdrachtspunt, MS-ruimte, transformator en LS-verdeling worden per project vastgelegd.
              </p>
              <p className="mt-3 leading-relaxed text-[#0d3b2e]/85">
                Lees hieronder hoe u een <a href="#aansluiting-aanvragen" className="font-medium underline underline-offset-4">middenspanningsaansluiting aanvraagt</a> en welke rol TerreVolt daarbij kan hebben.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {toepassingen.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#0d3b2e]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#0d3b2e]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section id="aansluiting-aanvragen" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">
                Middenspanningsaansluiting aanvragen: stappen en verantwoordelijkheden
              </h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Een middenspanningsproject raakt de netaansluiting én de installatie erachter. Uw netbeheerder beoordeelt
                de aanvraag en transportcapaciteit. TerreVolt verleent geen netaansluiting en kan geen netcapaciteit of
                vaste totale levertijd garanderen. Binnen de overeengekomen opdracht en bevoegdheid voeren wij montage,
                stationsrenovatie, aarding, schakelwerkzaamheden en metingen uit.
              </p>
              <ol className="mt-6 space-y-4">
                {aansluitStappen.map((stap, index) => (
                  <li key={stap.title} className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9ed42e] font-semibold text-[#0d3b2e]">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#0d3b2e]">{stap.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#0d3b2e]/80">{stap.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm leading-relaxed text-[#0d3b2e]/75">
                Lees ook de uitleg van{" "}
                <a href="https://www.liander.nl/grootzakelijk/aansluiting/erkende-installateur-inschakelen" target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">
                  Liander over voorbereiding met een installateur
                </a>{" "}
                en de{" "}
                <a href="https://www.mijnaansluiting.nl/hulp/voorbereiding-aanvraag" target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">
                  algemene aanvraagvoorbereiding op Mijnaansluiting.nl
                </a>
                . Controleer altijd de actuele route en eisen van uw eigen netbeheerder.
              </p>
              <div className="mt-6 rounded-2xl bg-[#f0f7e6] p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#0d3b2e]">Checklist voor uw projectvraag</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0d3b2e]/80">
                  Met deze gegevens kan de projectvraag gerichter worden beoordeeld. Niet alles bekend? Vermeld dan wat u al heeft en welke informatie nog wordt opgehaald.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {projectChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#0d3b2e]/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#0d3b2e]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={CONTACT_URL}
                  data-cta="Bespreek uw middenspanningsproject"
                  data-source-page="/kennis/middenspanning"
                  data-service="ls-ms-netmontage"
                  data-cta-location="aansluiting-checklist"
                  className="mt-5 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-[#0d3b2e] px-6 font-medium text-white transition-colors hover:bg-[#1a4a36]"
                >
                  Bespreek uw middenspanningsproject
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section id="werkzaamheden" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">
                Welk werk komt er bij middenspanning kijken?
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {werkzaamheden.map(({ t, d, to, link, service }) => (
                  <Link
                    key={t}
                    to={to}
                    data-cta={link}
                    data-source-page="/kennis/middenspanning"
                    data-service={service}
                    data-cta-location="werkzaamheden"
                    className="group rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-[#9ed42e]"
                  >
                    <h3 className="text-base font-semibold text-[#0d3b2e]">{t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0d3b2e]/80">{d}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#0d3b2e] underline decoration-[#9ed42e] underline-offset-4">
                      {link}
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section id="veiligheid" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Wie mag aan middenspanning werken?</h2>
              <p className="mt-4 leading-relaxed text-[#0d3b2e]/85">
                Werken aan of nabij middenspanning mag alleen met een passende, persoonsgebonden aanwijzing. Binnen
                netbeheeromgevingen geldt de BEI BHS met rollen als werkverantwoordelijke (WV), allround vakbekwaam
                persoon (AVP), vakbekwaam persoon (VP), voldoende onderricht persoon (VOP) en ploegleider (PL). Buiten die
                omgevingen vormt NEN 3840 de basis, met NEN 3140 voor de laagspanningszijde. Een aanwijzing is altijd
                werkgevers- en werkzaamhedengebonden: TerreVolt beoordeelt vóór inzet welke aanwijzing nodig is.
              </p>
              <p className="mt-3 leading-relaxed text-[#0d3b2e]/85">
                Meer hierover lees je op{" "}
                <Link to="/veiligheid" className="font-medium underline underline-offset-4">
                  Veiligheid en certificeringen
                </Link>
                .
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section id="faq" className="scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
              <h2 className="text-2xl font-semibold text-[#0d3b2e] sm:text-3xl">Veelgestelde vragen over middenspanning</h2>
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
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                Uw middenspanningsproject voorbereiden?
              </h2>
              <p className="mt-3 max-w-2xl text-white/85">
                Deel de projectlocatie, vermogensbehoefte, bestaande documenten en gewenste planning. TerreVolt beoordeelt
                welke montage, stationsrenovatie, aarding, schakelwerkzaamheden en metingen binnen de opdracht kunnen passen.
              </p>
              <div className="mt-6">
                <Link
                  to={CONTACT_URL}
                  data-cta="Bespreek uw middenspanningsproject"
                  data-source-page="/kennis/middenspanning"
                  data-service="ls-ms-netmontage"
                  data-cta-location="eind-cta"
                  className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-[#9ed42e] px-7 font-medium text-[#0d3b2e] transition-colors hover:bg-[#8cc022]"
                >
                  Bespreek uw middenspanningsproject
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
                  { to: "/kennis/laagspanning-middenspanning-hoogspanning", label: "Laagspanning vs middenspanning vs hoogspanning" },
                  { to: "/diensten/ls-ms-netmontage", label: "LS/MS-netmontage" },
                  { to: "/diensten/stationsrenovatie", label: "Stationsrenovatie" },
                  { to: "/diensten/meten-en-beproeven", label: "Meten en beproeven" },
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

export default Middenspanning;

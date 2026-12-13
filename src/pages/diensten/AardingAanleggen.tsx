import { LoadingImage } from "@/components/LoadingImage";
import { aardingFaq as faq } from "@/data/seoFaqs.mjs";
import { ArrowRight, Building2, Camera, CheckCircle2, Clock, Euro, Factory, FileCheck, Gauge, Home, MapPin, MessageCircle, Phone, Plug, ShieldCheck, Wrench, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/terrevolt/Footer";
import { Header } from "@/components/terrevolt/Header";
import { StickySubnav } from "@/components/terrevolt/StickySubnav";
import { SafetyStatement } from "@/components/terrevolt/SafetyStatement";
import { WhenToCall } from "@/components/terrevolt/WhenToCall";
import { company, SITE_URL, telHref } from "@/config/company";
import { usePageMeta } from "../../hooks/usePageMeta";
import { whatsappLink } from "@/lib/whatsapp";
import aardpenEigenFoto from "@/assets/aardpen-slaan-terrevolt.jpg.asset.json";
import meetrapportFoto from "@/assets/meetrapport-aardingsmeting.jpg.asset.json";
import meterkastFoto from "@/assets/aarding-meterkast.jpg";

const PAGE_PATH = "/aarding";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const CONTACT_URL = "/contact?type=aarding";

const waLink = whatsappLink(
  company.phone.e164,
  "Hallo TerreVolt, ik wil graag een prijsindicatie voor aardpen slaan / aarding meten. Mijn postcode is:",
);

const proofPoints = [
  { icon: Clock, text: "Reactie meestal binnen 1 werkdag" },
  { icon: Camera, text: "Foto meterkast meesturen voor snellere prijsindicatie" },
  { icon: FileCheck, text: "Meetrapport mogelijk voor installateur, keuring of dossier" },
  { icon: MapPin, text: "Aanvragen in Nederland, met aparte informatie voor Amsterdam" },
];

const heroBullets = [
  "Aardpen slaan voor woning, meterkast, laadpaal of zonnepanelen",
  "Aarding meten met duidelijke meetwaarden",
  "Meetrapport mogelijk voor installateur, keuring of opleverdossier",
  "Voor particulieren, VvE's, installateurs en bedrijven",
];

const situaties = [
  {
    icon: Home,
    title: "Oude woning zonder betrouwbare aarding",
    text: "Bij oudere woningen komt aarding via de waterleiding nog regelmatig voor. Zodra leidingen zijn vervangen door kunststof is die oplossing niet betrouwbaar.",
  },
  {
    icon: Plug,
    title: "Nieuwe of vervangen meterkast",
    text: "Bij een nieuwe groepenkast vraagt de installateur vaak om een gemeten aardingsvoorziening voordat de installatie wordt opgeleverd.",
  },
  {
    icon: Zap,
    title: "Laadpaal of zonnepanelen",
    text: "Een laadpaal of PV-installatie vraagt om goede aarding en potentiaalvereffening. Wij meten en leggen de waarden vast als dat nodig is.",
  },
  {
    icon: Wrench,
    title: "CV-ketel storing of slecht vlamsignaal",
    text: "Sommige cv-ketels, waaronder Intergas-toestellen, kunnen gevoelig reageren op ontbrekende of slechte aarding. Wij kunnen de aarding meten en verbeteren.",
  },
  {
    icon: ShieldCheck,
    title: "Afkeuring of controlemeting",
    text: "Is uw installatie afgekeurd of twijfelt u aan de aarding? Dan meten we de aardverspreidingsweerstand en adviseren we de juiste aanpak.",
  },
  {
    icon: Building2,
    title: "VvE, winkel of bedrijfspand",
    text: "Ook appartementen, winkels, werkplaatsen en technische ruimten kunnen een meetbaar opgeleverde aardingsvoorziening nodig hebben.",
  },
  {
    icon: Factory,
    title: "Zakelijke installaties",
    text: "Voor bedrijven, installateurs en aannemers leveren we aardingsmetingen, rapportages en uitvoering op projectlocaties.",
  },
];

const prijsFactoren = [
  "Grondsoort en benodigde diepte",
  "Bereikbaarheid van meterkast, kruipruimte, tuin of technische ruimte",
  "Aansluiting op hoofdaardrail en potentiaalvereffening",
  "Wel of geen meetrapport",
  "Aantal aardelektroden of meetpunten",
  "Planning, toegang en eventuele parkeersituatie",
];

const AardingAanleggen = () => {
  usePageMeta({
    title: "Aardpen laten slaan en aarding meten | TerreVolt",
    description:
      "Aardpen nodig of uw aarding laten meten? TerreVolt helpt woningen, VvE’s en bedrijven. Vraag een prijsindicatie aan met postcode en foto’s.",
    canonical: PAGE_PATH,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Aardpen laten slaan en aarding meten",
        serviceType: "Aardpen slaan, aarding aanleggen en aardingsmeting met meetrapport",
        description:
          "Plaatsen van aardpennen, aarding meten en meetrapportage voor woningen, meterkasten, cv-ketels, laadpalen, zonnepanelen, VvE's en bedrijven.",
        url: PAGE_URL,
        relatedLink: [`${SITE_URL}/aardpen-slaan-amsterdam`],
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Nederland" },
        availableChannel: [
          { "@type": "ServiceChannel", name: "Prijsindicatie aanvragen", serviceUrl: `${SITE_URL}${CONTACT_URL}` },
          { "@type": "ServiceChannel", name: "Telefonisch contact", servicePhone: { "@type": "ContactPoint", telephone: company.phone.e164 } },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Aarding", item: PAGE_URL },
        ],
      },
    ],
  });

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header />

      <main id="main-content" className="pt-20 sm:pt-24">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0d3b2e] via-[#1a4a36] to-[#0d3b2e] py-14 sm:py-20">
          <div className="absolute inset-0 opacity-[0.08]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(rgba(158, 212, 46, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(158, 212, 46, 0.4) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="container mx-auto px-5 sm:px-6 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#9ed42e] text-[#0d3b2e] px-4 py-2 rounded-full text-sm mb-6 tracking-wider uppercase">
                  Aarding &amp; aardingsmeting
                </div>
                <h1 className="text-[clamp(1.9rem,6.6vw,2.75rem)] sm:text-4xl lg:text-5xl text-white mb-5 leading-[1.12] hyphens-nl text-pretty" lang="nl">
                  Aardpen laten slaan en aarding laten meten
                </h1>
                <p className="text-[17px] sm:text-lg lg:text-xl text-white/85 mb-6 max-w-3xl leading-relaxed">
                  TerreVolt plaatst en meet aardingsvoorzieningen voor woningen, meterkasten, laadpalen, zonnepanelen,
                  VvE's, bedrijfspanden en technische installaties. Indien gewenst leveren wij een meetrapport voor
                  installateur, keuring of opleverdossier.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-8 max-w-3xl">
                  {heroBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-white/90 text-[15px] leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-[#9ed42e] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    to={CONTACT_URL}
                    data-cta="Prijsindicatie aanvragen aarding hero"
                    data-source-page="/aarding"
                    data-service="aarding"
                    data-cta-location="hero"
                    className="group bg-[#9ed42e] text-[#0d3b2e] px-6 sm:px-8 py-4 min-h-[56px] rounded-lg hover:bg-[#8bc41f] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span>Prijsindicatie aanvragen</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                  <a
                    href={telHref}
                    aria-label={`Bel TerreVolt: ${company.phone.display}`}
                    className="border-2 border-white/40 text-white px-6 sm:px-8 py-4 min-h-[56px] rounded-lg hover:border-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    {company.phone.display}
                  </a>
                  {waLink && (
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-2 border-white/40 text-white px-6 sm:px-8 py-4 min-h-[56px] rounded-lg hover:border-white transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      WhatsApp foto
                    </a>
                  )}
                </div>
              </div>

              <div className="relative">
                <LoadingImage
                  src={aardpenEigenFoto.url}
                  alt="TerreVolt-monteur slaat aardpennen in een bouwput"
                  width={1200}
                  height={1600}
                  loading="eager"
                  className="w-full aspect-[4/3] lg:aspect-[5/6] object-[center_45%] rounded-2xl border border-white/15 object-cover shadow-2xl"
                />
                <div className="absolute left-4 right-4 bottom-4 bg-white/95 backdrop-blur rounded-xl p-4 border border-white/60">
                  <div className="flex items-start gap-3">
                    <Gauge className="w-6 h-6 text-[#0d3b2e] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-[#0d3b2e] text-sm leading-relaxed">
                      Aardingsmeting met duidelijke meetwaarden en rapportage mogelijk.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <StickySubnav
          ariaLabel="Paginanavigatie Aarding aanleggen"
          items={[
            { label: "Situaties", href: "#situaties" },
            { label: "Potentiaalvereffening", href: "#potentiaalvereffening" },
            { label: "Kosten", href: "#kosten" },
            { label: "Aarding meten", href: "#aarding-meten" },
            { label: "Werkgebied", href: "#werkgebied" },
            { label: "FAQ", href: "#veelgestelde-vragen" },
            { label: "Contact", href: "#contact" },
          ]}
        />


        <section className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12 py-6 sm:py-8">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {proofPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.text} className="flex items-start gap-3">
                    <span className="w-9 h-9 flex-shrink-0 rounded-lg bg-[#f0f7e6] flex items-center justify-center">
                      <Icon className="w-[18px] h-[18px] text-[#0d3b2e]" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="text-[15px] text-[#495057] leading-snug">{point.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="situaties" className="py-16 md:py-24 bg-white scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#0d3b2e] mb-4 hyphens-nl" lang="nl">
                Wanneer is aarding laten aanleggen nodig?
              </h2>
              <p className="text-lg sm:text-xl text-[#6c757d] leading-relaxed">
                De meeste aanvragen ontstaan rond veiligheid, oplevering of uitbreiding van de installatie.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {situaties.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-[#9ed42e] hover:shadow-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-[#f0f7e6] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#9ed42e] transition-colors duration-300">
                      <Icon className="w-6 h-6 text-[#0d3b2e] group-hover:text-white transition-colors duration-300" strokeWidth={2} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg text-[#0d3b2e] mb-2 hyphens-nl" lang="nl">{item.title}</h3>
                    <p className="text-[#6c757d] text-sm leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 max-w-6xl mx-auto bg-[#f8f9fa] border border-gray-200 rounded-xl p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-7 lg:gap-10 items-start">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#0d3b2e] text-[#9ed42e] px-4 py-2 rounded-full text-sm mb-4 tracking-wider uppercase">
                    <Wrench className="w-4 h-4" aria-hidden="true" />
                    CV-ketel storing
                  </div>
                  <h3 className="text-2xl sm:text-3xl text-[#0d3b2e] mb-4 hyphens-nl" lang="nl">
                    CV-ketel storing door slechte aarding?
                  </h3>
                  <p className="text-[#495057] leading-relaxed mb-4">
                    Sommige cv-ketels gebruiken een vlamsignaal of ionisatiesignaal om veilig te controleren of de brander goed werkt. Bij een ontbrekende of slechte aarding kan dat signaal verstoord raken. Dat kan bij bepaalde toestellen, waaronder Intergas-ketels, terugkomen als storing rond geen of slecht vlamsignaal.
                  </p>
                  <p className="text-[#495057] leading-relaxed">
                    TerreVolt repareert geen cv-ketel en sleutelt niet aan gasblok, brander of rookgasafvoer. Wij kunnen wel de aarding van de meterkast, het stopcontact, de hoofdaardrail en de aardpen controleren, meten en waar nodig verbeteren.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <h4 className="text-lg text-[#0d3b2e] mb-4">Wat kunnen wij controleren?</h4>
                  <ul className="space-y-3">
                    {[
                      "Geaard stopcontact bij de cv-ketel",
                      "Hoofdaardrail en meterkastaarding",
                      "Aardpen en aardverspreidingsweerstand",
                      "Meetrapport voor installateur of dossier",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[#495057] leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-[#9ed42e] flex-shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="potentiaalvereffening" className="py-16 md:py-24 bg-[#f0f7e6] scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl sm:text-4xl text-[#0d3b2e] mb-5 hyphens-nl" lang="nl">
                Potentiaalvereffening en de hoofdaardrail
              </h2>
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="text-xl text-[#0d3b2e] mb-3">Doel en verschil met een aardelektrode</h3>
                  <p className="text-[#495057] leading-relaxed">
                    Potentiaalvereffening verbindt gelijktijdig aanraakbare, geleidende delen om gevaarlijke
                    spanningsverschillen tussen die delen te beperken. Een aardelektrode maakt daarentegen verbinding
                    met de aarde. Beide kunnen onderdeel van de aardingsvoorziening zijn, maar hebben een eigen functie.
                  </p>
                  <p className="mt-4 text-[#495057] leading-relaxed">
                    De hoofdaardrail is het centrale verbindingspunt voor onder meer de aardleiding en
                    potentiaalvereffeningsleidingen. De aanwezigheid van een rail alleen zegt nog niets over de kwaliteit
                    van de verbindingen of de aardverspreidingsweerstand.
                  </p>
                </div>
                <div className="rounded-xl border border-[#9ed42e]/40 bg-white p-6">
                  <h3 className="text-xl text-[#0d3b2e] mb-3">Wanneer laten beoordelen?</h3>
                  <ul className="space-y-3">
                    {[
                      "Bij een nieuwe of gewijzigde meterkast, laadpaal of PV-installatie",
                      "Bij renovatie van een woning, appartement, VvE-pand of bedrijfspand",
                      "Bij technische ruimten, stations of meerdere geleidende installatiedelen",
                      "Wanneer onduidelijk is hoe aardelektrode, hoofdaardrail en vereffening zijn verbonden",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[15px] text-[#495057] leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-[#9ed42e] flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-7 text-[#495057] leading-relaxed">
                Waar dit bij de opdracht hoort, leggen we de relevante verbindingen en metingen meetbaar vast. Dat kan
                een controle van verbindingen en een afzonderlijke aardingsmeting omvatten, afhankelijk van de installatie.
                TerreVolt is gevestigd in {company.address.city} en beoordeelt aanvragen in {company.address.city} en
                andere werkgebieden op locatie en planning.
              </p>
              <Link
                to={CONTACT_URL}
                data-cta="Potentiaalvereffening laten beoordelen"
                data-source-page="/aarding"
                data-service="potentiaalvereffening"
                data-cta-location="potentiaalvereffening"
                className="mt-6 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-[#0d3b2e] px-7 font-medium text-white transition-colors hover:bg-[#1a4a36]"
              >
                Bespreek potentiaalvereffening voor uw locatie
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="kosten" className="py-16 md:py-24 bg-[#f8f9fa] scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#0d3b2e] text-[#9ed42e] px-4 py-2 rounded-full text-sm mb-5 tracking-wider uppercase">
                  <Euro className="w-4 h-4" aria-hidden="true" />
                  Kosten
                </div>
                <h2 className="text-3xl sm:text-4xl text-[#0d3b2e] mb-5 hyphens-nl" lang="nl">
                  Wat kost een aardpen laten slaan?
                </h2>
                <p className="text-[#6c757d] leading-relaxed mb-6">
                  De juiste prijs hangt af van uw situatie. Met postcode en foto's van de meterkast kunnen we veel sneller
                  inschatten wat nodig is en vooraf duidelijkheid geven over aanpak, planning en meetrapport.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {prijsFactoren.map((factor) => (
                    <div key={factor} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4">
                      <CheckCircle2 className="w-5 h-5 text-[#9ed42e] flex-shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                      <span className="text-[15px] text-[#495057] leading-relaxed">{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
              <LoadingImage
                src={meterkastFoto}
                alt="Meterkast controleren voor aardpen slaan en aarding meten"
                width={1280}
                height={960}
                loading="lazy"
                className="w-full h-auto rounded-2xl border border-gray-200 object-cover"
              />
            </div>
          </div>
        </section>

        <section id="aarding-meten" className="py-16 md:py-24 bg-[#0d3b2e] scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#9ed42e] text-[#0d3b2e] px-4 py-2 rounded-full text-sm mb-5 tracking-wider uppercase">
                    Aardingsmeting
                  </div>
                  <h2 className="text-3xl sm:text-4xl text-white mb-5 hyphens-nl" lang="nl">
                    Aarding laten meten: werkwijze, meetrapport en vervolgstappen
                  </h2>
                  <p className="text-white/80 leading-relaxed mb-5">
                    Een professionele beoordeling begint bij de installatie en de situatie op locatie. De gekozen
                    meetmethode hangt onder meer af van het aardingsstelsel, de bereikbaarheid en de omstandigheden
                    tijdens de meting. Geen enkele methode is in iedere situatie vanzelfsprekend voldoende.
                  </p>
                  <p className="text-white/80 leading-relaxed">
                    We leggen vast welke meetcondities en meetpunten gelden, welk meetapparaat en welke methode zijn
                    gebruikt en welke meetwaarde daaruit volgt. Het toepasselijke beoordelingscriterium hoort daarbij:
                    er geldt geen universele 2-ohm-eis voor iedere installatie.
                  </p>
                </div>
                <div>
                  <LoadingImage
                    src={meetrapportFoto.url}
                    alt="Digitale aardmeter met aangesloten meetsnoeren in een koffer"
                    width={1440}
                    height={1080}
                    loading="lazy"
                    className="w-full h-auto rounded-2xl border border-white/15 object-cover"
                  />
                  <p className="mt-3 text-sm text-white/70">Eigen foto van meetapparatuur; dit is geen meetrapport of keuringsuitslag.</p>
                </div>
              </div>

              <div id="meetrapport" className="mt-10 rounded-2xl bg-white p-6 sm:p-8 scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
                <h3 className="text-2xl text-[#0d3b2e]">Wat staat in een meetrapport?</h3>
                <p className="mt-3 text-[#6c757d] leading-relaxed">
                  Dit is een beschrijving van mogelijke rapportonderdelen, geen voorbeeldrapport of verslag van een
                  uitgevoerd project. De definitieve inhoud sluit aan op de installatie en de overeengekomen opdracht.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    "Locatie, datum en relevante meetomstandigheden",
                    "Gebruikt meetapparaat en gekozen meetmethode",
                    "Beschrijving van de onderzochte meetpunten",
                    "Meetwaarden met een duidelijke eenheid",
                    "Toegepast beoordelingscriterium en toelichting",
                    "Vervolgstappen wanneer verbetering of extra beoordeling nodig is",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[15px] text-[#495057] leading-relaxed">
                      <FileCheck className="w-5 h-5 text-[#0d3b2e] flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[#6c757d] leading-relaxed">
                  Wijkt het resultaat af van het toepasselijke criterium, dan bespreken we mogelijke verbetering van
                  verbindingen, uitbreiding van de aardingsvoorziening of aanvullende metingen. Een TerreVolt-rapport
                  is geen automatische goedkeuring door een keuringsinstantie of netbeheerder.
                </p>
                <Link
                  to={CONTACT_URL}
                  data-cta="Aardingsmeting en meetrapport aanvragen"
                  data-source-page="/aarding"
                  data-service="aardingsmeting"
                  data-cta-location="aarding-meten"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[#0d3b2e] text-white px-7 py-4 min-h-[56px] rounded-lg hover:bg-[#1a4a36] transition-colors"
                >
                  Vraag een aardingsmeting aan
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="werkgebied" className="py-16 md:py-24 bg-white scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <MapPin className="mx-auto mb-4 h-8 w-8 text-[#0d3b2e]" aria-hidden="true" />
              <h2 className="text-3xl sm:text-4xl text-[#0d3b2e] mb-4 hyphens-nl" lang="nl">
                Aarding in uw regio aanvragen
              </h2>
              <p className="text-lg text-[#6c757d] leading-relaxed">
                TerreVolt beoordeelt particuliere en zakelijke aanvragen in Nederland op locatie, werkpakket en planning.
                Voor een appartement, VvE of bedrijfspand in de hoofdstad leest u meer over{" "}
                <Link
                  to="/aardpen-slaan-amsterdam"
                  data-cta="Aarding in Amsterdam vanuit werkgebied"
                  data-source-page="/aarding"
                  data-service="aarding-amsterdam"
                  data-cta-location="werkgebied"
                  className="font-medium text-[#0d3b2e] underline decoration-[#9ed42e] underline-offset-4"
                >
                  aardpen slaan en aarding meten in Amsterdam
                </Link>
                . Voor andere locaties kunt u uw postcode en foto's via dezelfde aanvraagroute sturen.
              </p>
            </div>
          </div>
        </section>

        <section id="veelgestelde-vragen" className="py-16 md:py-24 bg-[#f8f9fa] scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#0d3b2e] mb-4">Veelgestelde vragen over aarding</h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-4">
              {faq.map((item) => (
                <details key={item.q} className="group bg-white border border-gray-200 rounded-xl p-5 open:border-[#9ed42e]">
                  <summary className="cursor-pointer list-none text-[#0d3b2e] text-lg flex items-start justify-between gap-4 min-h-[44px]">
                    <h3 className="text-lg text-[#0d3b2e]">{item.q}</h3>
                    <span className="text-[#9ed42e] transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-[#6c757d] leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <WhenToCall
          variant="muted"
          items={[
            "Bij het slaan van een aardpen of aardelektrode",
            "Bij aarding via oude waterleiding",
            "Bij aarding voor laadpaal of zonnepanelen",
            "Bij cv-ketel storing door mogelijk slechte aarding",
            "Bij aardingsmeting en meetrapportage",
            "Bij meterkastvervanging of afkeuring",
            "Bij bedrijfspand, VvE of technische ruimte",
          ]}
        />

        <SafetyStatement />

        <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-[#0d3b2e] via-[#1a4a36] to-[#0d3b2e] relative overflow-hidden scroll-mt-[10rem] sm:scroll-mt-[11.5rem]">
          <div className="container mx-auto px-5 sm:px-6 lg:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-6 hyphens-nl" lang="nl">
                Aarding laten controleren of <span className="text-[#9ed42e]">aardpen laten slaan?</span>
              </h2>
              <p className="text-lg sm:text-xl text-white/85 mb-10 leading-relaxed">
                Stuur postcode en foto's van de meterkast. Dan krijgt u sneller duidelijkheid over aanpak, prijsindicatie en planning.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
                <Link
                  to={CONTACT_URL}
                  data-cta="Prijsindicatie aanvragen hub eind CTA"
                  data-source-page="/aarding"
                  data-service="aarding"
                  data-cta-location="eind-cta"
                  className="bg-[#9ed42e] text-[#0d3b2e] px-8 py-4 min-h-[56px] rounded-lg hover:bg-[#8bc41f] transition-colors flex items-center justify-center"
                >
                  Prijsindicatie aanvragen
                </Link>
                <a
                  href={telHref}
                  className="border-2 border-white/40 text-white px-8 py-4 min-h-[56px] rounded-lg hover:border-white transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Bel TerreVolt
                </a>
                {waLink && (
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-[#9ed42e] text-[#9ed42e] px-8 py-4 min-h-[56px] rounded-lg hover:bg-[#9ed42e] hover:text-[#0d3b2e] transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    WhatsApp foto
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="h-20 md:hidden" aria-hidden="true" />
      </main>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={telHref}
            className="flex flex-col items-center justify-center gap-1 min-h-[52px] rounded-lg border border-[#0d3b2e]/20 text-[#0d3b2e] text-xs"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            Bel
          </a>
          {waLink ? (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 min-h-[52px] rounded-lg border border-[#0d3b2e]/20 text-[#0d3b2e] text-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              WhatsApp
            </a>
          ) : (
            <a
              href={`mailto:${company.email}`}
              className="flex flex-col items-center justify-center gap-1 min-h-[52px] rounded-lg border border-[#0d3b2e]/20 text-[#0d3b2e] text-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              E-mail
            </a>
          )}
          <Link
            to={CONTACT_URL}
            data-cta="Prijsindicatie aanvragen hub sticky mobiel"
            data-source-page="/aarding"
            data-service="aarding"
            data-cta-location="sticky-mobiel"
            className="flex items-center justify-center min-h-[52px] rounded-lg bg-[#9ed42e] text-[#0d3b2e] text-xs text-center px-2"
          >
            Prijsindicatie
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AardingAanleggen;

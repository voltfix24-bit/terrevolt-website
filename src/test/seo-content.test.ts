import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  aardingFaq,
  amsterdamFaq,
  middenspanningFaqs,
  spanningsniveausFaqs,
} from "@/data/seoFaqs.mjs";

const ROOT = join(__dirname, "..", "..");
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

const sharedSources = [
  "src/hooks/usePageMeta.ts",
  "scripts/tighten-seo-meta.mjs",
  "scripts/prerender-seo.mjs",
];

const cases = [
  {
    route: "/kennis/middenspanning",
    page: "src/pages/kennis/Middenspanning.tsx",
    title: "Middenspanning: aansluiting en uitleg | TerreVolt",
    description: "Wanneer is een middenspanningsaansluiting nodig? Lees hoe een MS-installatie werkt en wat komt kijken bij montage, veiligheid en uitvoering.",
  },
  {
    route: "/kennis/laagspanning-middenspanning-hoogspanning",
    page: "src/pages/kennis/Spanningsniveaus.tsx",
    title: "Verschil laag-, midden- en hoogspanning | TerreVolt",
    description: "Wat is het verschil tussen LS, MS en HS? Bekijk de spanningsniveaus, toepassingen en regels overzichtelijk naast elkaar, met uitleg uit de praktijk.",
  },
  {
    route: "/aarding",
    page: "src/pages/diensten/AardingAanleggen.tsx",
    title: "Aarding aanleggen, meten of herstellen | TerreVolt",
    description: "Aardpen nodig of uw aarding laten controleren? TerreVolt helpt bij aanleg, meting en herstel. Bekijk de werkwijze en vraag een prijsindicatie aan.",
  },
  {
    route: "/diensten/schakelwerk",
    page: "src/pages/diensten/Schakelwerk.tsx",
    title: "Schakelwerk LS/MS en veiligstellen | TerreVolt",
    description: "Ondersteuning bij vrijschakelen, veiligstellen en inbedrijfname van LS/MS-installaties. Bespreek de werkzaamheden en planning met TerreVolt.",
  },
  {
    route: "/contact",
    page: "src/pages/Contact.tsx",
    title: "Contact TerreVolt | Aarding of infraproject aanvragen",
    description: "Aardpen, aardingsmeting of LS/MS-project bespreken? Stuur uw locatie, wensen en foto’s. Neem contact op met TerreVolt via telefoon, WhatsApp of formulier.",
  },
];

describe("SEO-metadatabronnen", () => {
  for (const item of cases) {
    it(`houdt titel en description voor ${item.route} overal exact gelijk`, () => {
      for (const source of [...sharedSources, item.page]) {
        const text = read(source);
        expect(text, `${source}: titel`).toContain(item.title);
        expect(text, `${source}: description`).toContain(item.description);
      }
    });
  }

  it("laat de homepagetitel ongewijzigd", () => {
    expect(read("src/hooks/usePageMeta.ts")).toContain("TerreVolt BV | LS/MS-infrastructuur en aarding");
  });
});

describe("SEO-inhoud en structured data", () => {
  it("werkt beide artikelen af met behoud van publicatiedatum", () => {
    for (const file of ["src/pages/kennis/Middenspanning.tsx", "src/pages/kennis/Spanningsniveaus.tsx", "scripts/prerender-seo.mjs"]) {
      expect(read(file)).toContain('datePublished: "2026-08-24"');
      expect(read(file)).toContain('dateModified: "2026-12-13"');
    }
  });

  it("bevat de expliciete spanningsvragen zonder dubbele FAQ-vragen", () => {
    const questions = spanningsniveausFaqs.map((item) => item.q);
    expect(questions).toEqual(expect.arrayContaining([
      "Wat is laagspanning?",
      "Tot welke spanning spreken we over laagspanningsinstallaties?",
      "Hoeveel volt is hoogspanning?",
      "Wat betekent kV?",
    ]));
    expect(new Set(questions).size).toBe(questions.length);
  });

  it("bevat de middenspanningsaanvraag zonder oude absolute claims", () => {
    expect(middenspanningFaqs.some((item) => item.q === "Hoe vraag ik middenspanning aan?")).toBe(true);
    const content = read("src/pages/kennis/Middenspanning.tsx") + middenspanningFaqs.map((item) => item.a).join(" ");
    expect(content).not.toContain("vanaf ongeveer 3x630");
    expect(content).not.toContain("meerdere maanden tot ruim een jaar");
    expect(content).toContain('id="aansluiting-aanvragen"');
    expect(content).toContain("Bespreek uw middenspanningsproject");
  });

  it("gebruikt één gedeelde FAQ-bron voor runtime en prerender", () => {
    const prerender = read("scripts/prerender-seo.mjs");
    expect(aardingFaq.length).toBeGreaterThan(5);
    expect(amsterdamFaq.some((item) => item.q.includes("appartement of VvE-pand"))).toBe(true);
    expect(prerender).toContain("faqs: aardingFaq");
    expect(prerender).toContain("faqs: amsterdamFaq");
    expect(prerender).toContain("faqs: middenspanningFaqs");
    expect(prerender).toContain("faqs: spanningsniveausFaqs");
    expect(prerender).toContain("page.faqs.map");
    expect(prerender).toContain("assertVisibleFaqs(html, item)");
  });

  it("bewaakt ontdubbeling en de nieuwe aardingssecties", () => {
    const aarding = read("src/pages/diensten/AardingAanleggen.tsx");
    expect(aarding).toContain('id="potentiaalvereffening"');
    expect(aarding).toContain('id="aarding-meten"');
    expect(aarding).toContain("Wat staat in een meetrapport?");
    expect(aarding).not.toContain("eerste scherpe stadspagina");
    expect(aarding).not.toContain("volgende steden volgen");
    expect(aarding).not.toContain('id="amsterdam"');
  });

  it("meet de nieuwe project-CTA's met PII-vrije locatiegegevens", () => {
    for (const file of ["src/pages/kennis/Middenspanning.tsx", "src/pages/kennis/Spanningsniveaus.tsx"]) {
      const content = read(file);
      expect(content).toContain('data-source-page="/kennis/');
      expect(content).toContain('data-service="');
      expect(content).toContain('data-cta-location="eind-cta"');
    }
    expect(read("src/components/analytics/RouteTracker.tsx")).toContain("source_page: sourcePage");
  });
});

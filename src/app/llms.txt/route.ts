import { faqs as adsFaqs } from "@/content/ads";
import { faqs as airFaqs } from "@/content/air";
import { faqs as dentalFaqs } from "@/content/dental";
import { faqs as taxFaqs } from "@/content/tax";
import { faqs as waterFaqs } from "@/content/water";
import { BRAND, DIVISIONS, DIVISION_LIST, absoluteUrl } from "@/lib/site";

/**
 * llms.txt (llmstxt.org): a plain summary of the site for AI assistants, with
 * each business's key facts and its most-asked question answered. Google
 * ignores it; ChatGPT, Perplexity and Claude-style agents may read it.
 */
const firstFaq = {
  dental: dentalFaqs[0],
  restoration: waterFaqs[0],
  air: airFaqs[0],
  digital: adsFaqs[0],
  tax: taxFaqs[0],
} as const;

export function GET() {
  const lines: string[] = [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.description}`,
    "",
    BRAND.disclaimer,
    "",
    "## Businesses",
    "",
    ...DIVISION_LIST.map((d) => `- [${d.name}](${absoluteUrl(d.path)}): ${d.tagline}. ${d.area}. Phone ${d.phone.display}. Hours: ${d.hoursText.join(", ")}.`),
    "",
    "## Most-asked questions",
    "",
    ...DIVISION_LIST.flatMap((d) => [`### ${firstFaq[d.key].q} (${d.name})`, "", firstFaq[d.key].a, ""]),
    "## Company",
    "",
    `- [About ${BRAND.name}](${absoluteUrl("/about")}): the four rules every business keeps.`,
    `- [Contact](${absoluteUrl("/contact")}): phone numbers, emails and a message form for every team.`,
    `- [Privacy policy](${absoluteUrl("/privacy-policy")})`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    `- Air: every business class ticket is sold at 50% of the airline's lowest published business class fare for the same flight, cabin and date. See ${absoluteUrl(DIVISIONS.air.path)}.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

export type LegalSection = { heading: string; body: string[]; list?: string[] };

export const disclaimerPage: { title: string; sections: LegalSection[] } = {
  title: "Disclaimer & Terms of Use",
  sections: [
    {
      heading: "Educational & Informational Purpose Only",
      body: [
        "All articles, research transcripts, creative illustrations ([THE SCRIPT]), and entries in the Master Lexicon on Universal Thinkers are provided strictly for educational, informational, and public-interest commentary purposes. Nothing on this website constitutes—or should be taken as—medical, health, financial, investment, legal, or professional advice. Always consult a qualified professional regarding any medical condition, financial decision, or legal matter.",
      ],
    },
    {
      heading: "Independent Commentary & Due Diligence",
      body: [
        "The views, analyses, and deconstructions presented on this site reflect the independent research and opinions of the authors based on publicly available records and cited sources. While we strive for accuracy and transparency, no single source holds a monopoly on truth. Readers are encouraged to verify primary sources and conduct their own due diligence.",
      ],
    },
    {
      heading: "AI-Assisted Research & Verification",
      body: [
        "Portions of the research, summaries, and analyses on Universal Thinkers are compiled or drafted with the assistance of artificial intelligence tools based on cited third-party sources. While we review materials for alignment with public records, AI-generated summaries may occasionally omit nuance. Primary authority rests with the underlying linked sources.",
      ],
    },
    {
      heading: "Fictionalized Scenes & Naming Separation ([THE SCRIPT])",
      body: [
        "While our research analyses reference real organizations and public records with source citations, all dramatic segments labeled [THE SCRIPT] and all related Young Adult fiction on KidsOpinionsCount.com use entirely fictional characters, settings, and organizations. No character or entity in [THE SCRIPT] is intended to represent any real individual or specific company, living or corporate; they are composite illustrations of broader systemic dynamics.",
      ],
    },
    {
      heading: "External Links & Third-Party Sources",
      body: [
        "This website contains hyperlinks to external websites, studies, and public documents for reference and verification. Universal Thinkers does not control, endorse, or guarantee the ongoing accuracy, availability, or privacy practices of third-party websites.",
      ],
    },
    {
      heading: "Corrections & Right of Reply",
      body: [
        "Universal Thinkers is committed to accurate public-interest commentary. If any individual, organization, or entity believes a factual error has been published regarding their public record, they may contact us at [Insert Dedicated Contact Email] with supporting documentation. Verified factual errors will be promptly corrected or clarified, and we welcome concise responses from named entities for consideration alongside relevant articles.",
      ],
    },
    {
      heading: "Open Access & Copyright",
      body: [
        "Original text created by MAKS and Michael Scot (AI) on this platform is dedicated freely to the public commons for non-commercial educational use, sharing, and public inquiry. All third-party trademarks, quotes, and referenced works remain the property of their respective owners and are cited under principles of fair dealing/fair use for commentary, criticism, and research.",
      ],
    },
    {
      heading: "Governing Law",
      body: [
        "Universal Thinkers operates out of Canada. By accessing this website, you agree that any disputes arising from its content or use shall be governed by the laws of the Province of Manitoba and the federal laws of Canada applicable therein, without regard to conflict of law principles.",
      ],
    },
  ],
};

export const correctionsPage: { title: string; intro: string; sections: LegalSection[] } = {
  title: "Corrections & Right of Reply Policy",
  intro:
    "Universal Thinkers is a non-commercial educational and public-interest commentary platform based in Canada. We strive to ensure that all factual statements in our investigations are grounded in cited public records, academic research, and credible reporting.",
  sections: [
    {
      heading: "Reporting a Factual Error",
      body: [
        "If you believe an article on Universal Thinkers contains a verifiable factual error regarding a public record, corporate filing, or documented event, please contact our editorial desk at [Insert Your Dedicated Email, e.g., editorial@universalthinkers.com] with:",
      ],
      list: [
        "The exact title and URL of the article.",
        "The specific statement in question.",
        "Links to primary documentation or public records supporting the correction.",
      ],
    },
    {
      heading: "",
      body: [
        "When a factual error is verified, we will update the text promptly and append a transparent correction note at the bottom of the article.",
      ],
    },
    {
      heading: "Right of Reply",
      body: [
        "We welcome concise, good-faith responses or clarifications from organizations, researchers, or public entities referenced in our investigations. Relevant responses may be published alongside the original investigation to give readers full context.",
        "Note: Universal Thinkers distinguishes clearly between cited factual records, independent commentary/opinion, and fictionalized creative illustrations ([THE SCRIPT]). While we promptly correct verified factual errors, we do not remove good-faith public-interest commentary or properly cited public records.",
      ],
    },
  ],
};

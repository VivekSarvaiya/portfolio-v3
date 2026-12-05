import { DATA } from "@/data/resume";

const siteUrl = DATA.url.replace(/\/$/, "");
const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const sameAs = Object.values(DATA.contact.social)
  .map((social) => social.url)
  .filter((url) => url.startsWith("http"));

const knowsAbout = Array.from(new Set(DATA.skills.map((skill) => skill.name)));

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: DATA.name,
      givenName: DATA.name.split(" ")[0],
      familyName: DATA.name.split(" ").slice(1).join(" "),
      url: `${siteUrl}/`,
      image: new URL(DATA.avatarOgUrl ?? DATA.avatarUrl, `${siteUrl}/`).toString(),
      jobTitle: DATA.jobTitle,
      description: DATA.summary,
      email: `mailto:${DATA.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      sameAs,
      worksFor: {
        "@type": "Organization",
        name: DATA.experience[0]?.company ?? DATA.name,
      },
      alumniOf: DATA.education.map((education) => ({
        "@type": "CollegeOrUniversity",
        name: education.school,
        url: education.href,
      })),
      knowsAbout,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: `${DATA.name} — ${DATA.jobTitle}`,
      description: DATA.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: `${DATA.name} — ${DATA.jobTitle}`,
      description: DATA.description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}

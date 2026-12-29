import { floramorie } from "./floramorie";
import { portfolio } from "./portfolio";

/** The picture shown when the site is shared. See docs/seo.md to change it. */
export const socialImage = {
  url: "/images/social-preview.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Angela Bonsol, Full-Stack Software Engineer. Engineering, creativity, leadership. A vinyl record with a cherry blossom label.",
};

const { name, role, siteUrl, description, links, hero } = portfolio;
const personId = `${siteUrl}/#person`;

/**
 * Facts for search engines, in the Schema.org vocabulary. Collabera and Ally Financial are left
 * out: `worksFor` means a current employer, and Ally Financial was a client.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: `${siteUrl}/`,
      name: `${name} | ${role}`,
      description,
      inLanguage: "en",
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name,
      jobTitle: role,
      url: `${siteUrl}/`,
      image: `${siteUrl}${hero.image.src}`,
      sameAs: links.map(({ href }) => href),
      knowsAbout: [
        "Software Engineering",
        "Java",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "SQL",
        "Full-Stack Development",
        "REST APIs",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Pace University",
        url: "https://www.pace.edu/",
      },
    },
    {
      "@type": "Organization",
      name: "Floramorie",
      url: floramorie.website.href,
      founder: { "@id": personId },
    },
  ],
};

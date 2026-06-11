const fallbackSiteUrl = "https://nsikak-menim-portfolio.vercel.app";

function normaliseSiteUrl(value: string) {
  return value.replace(/\/$/, "");
}

export const siteUrl = normaliseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl);

export const site = {
  name: "Nsikak Menim",
  title: "Nsikak Menim | Growth & Product Marketing Associate",
  description:
    "Portfolio of Nsikak Menim, a Growth and Product Marketing Associate focused on customer research, product positioning, GTM strategy, lifecycle growth, and measurable growth execution for early-stage products.",
  shortDescription:
    "Growth and Product Marketing portfolio focused on customer insight, positioning, GTM strategy, and measurable growth execution.",
  url: siteUrl,
  location: "Lagos, Nigeria",
  email: "nemenim@gmail.com",
  linkedIn: "https://www.linkedin.com/in/nsikak-menim-07b772415/",
  buildprize: "https://www.buildprize.org",
  ogImage: "/images/og/nsikak-menim-og.png",
  keywords: [
    "Nsikak Menim",
    "Growth Marketing",
    "Product Marketing",
    "GTM Strategy",
    "Customer Research",
    "Product Positioning",
    "Lifecycle Growth",
    "Portfolio",
    "Lagos Nigeria",
  ],
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Growth & Product Marketing Associate",
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [site.linkedIn, site.buildprize],
  knowsAbout: [
    "Customer research",
    "Product positioning",
    "Go-to-market strategy",
    "Growth marketing",
    "Lifecycle marketing",
    "Conversion optimisation",
    "Marketing analytics",
  ],
};

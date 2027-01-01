export const SITE = {
  name: "TheWageReport",
  domain: "thewagereport.com",
  url: "https://thewagereport.com",
  tagline: "Independent Labor Economics, FLSA Compliance & Payroll Standards",
  description: "Independent financial publication providing source-cited guides, FLSA labor law breakdowns, IRS payroll tax analysis, and wage estimation tools.",
  language: "en-US",
  locale: "en_US",
  foundingYear: 2026,
  email: "hello@thewagereport.com",
  contactFormEndpoint: "",
  adsensePublisherId: "ca-pub-4674211063760769",
  // Enable only after configuring a Google-certified CMP for applicable regions.
  adsEnabled: import.meta.env?.PUBLIC_ADS_ENABLED === "true",
  verification: { google: "", bing: "", yandex: "" },
  indexNowKey: "d28c5a05a99f5176adf74a2dd2414fd5",
};

export const AUTHOR = {
  name: "Eren Şimşir",
  slug: "eren-simsir",
  role: "Founder & Editor · Computer Engineer and Compensation Analyst",
  photo: "/images/eren-simsir.jpg",
  linkedin: "https://www.linkedin.com/in/ernsmsr/",
  github: "https://github.com/cynorra",
  shortBio: "Computer engineer (B.Sc. Düzce University) and M.Sc. student at Kocaeli University, also completing a double major in industrial engineering, and compensation analyst. Builds the calculators on this site and checks each formula against Department of Labor and IRS sources.",
};

export const NAV = [
  { href: "/guides/", label: "Articles & Guides" },
  { href: "/calculators/", label: "Calculators" },
  { href: "/methodology/", label: "Methodology" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

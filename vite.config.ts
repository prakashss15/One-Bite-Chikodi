import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { restaurant as r } from "./src/data/restaurant";
export default defineConfig(({ mode }) => {
  const domain = loadEnv(mode, ".", "VITE_").VITE_SITE_URL;
  const origin = domain ? new URL(domain).origin : undefined;
  return {
    plugins: [
      react(),
      tailwind(),
      {
        name: "restaurant-metadata",
        transformIndexHtml() {
          return [
            ...(origin
              ? [
                  {
                    tag: "link",
                    attrs: { rel: "canonical", href: origin + "/" },
                  },
                  {
                    tag: "meta",
                    attrs: { property: "og:url", content: origin + "/" },
                  },
                ]
              : []),
            {
              tag: "meta",
              attrs: {
                property: "og:image",
                content: (origin ?? "") + "/images/restaurant/inside3.webp",
              },
            },
            {
              tag: "script",
              attrs: { type: "application/ld+json" },
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Restaurant",
                name: r.name,
                alternateName: "One Bite Chikkodi",
                telephone: r.tel.slice(4),
                address: {
                  "@type": "PostalAddress",
                  streetAddress: r.address.split(", Chikkodi")[0],
                  addressLocality: "Chikkodi",
                  addressRegion: "Karnataka",
                  postalCode: "591201",
                  addressCountry: "IN",
                },
                hasMap: r.maps,
                servesCuisine: "Fast food",
                openingHoursSpecification: {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: r.opens,
                  closes: r.closes,
                },
              }),
            },
          ];
        },
        generateBundle() {
          if (origin)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`,
            });
        },
      },
    ],
  };
});

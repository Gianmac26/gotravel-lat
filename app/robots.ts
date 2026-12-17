import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/pago/", "/api/"],
    },
    sitemap: "https://goviaje.uk/sitemap.xml",
  };
}

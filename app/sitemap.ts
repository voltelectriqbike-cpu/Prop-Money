import { MetadataRoute } from "next";
import { siteConfig } from "@/src/config/site";
import { pillarPages } from "@/lib/pillars";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString();

  // Core static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/shop`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/payment-methods`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // Dynamic pillar/hub routes from single source of truth
  const pillarRoutes: MetadataRoute.Sitemap = Object.values(pillarPages).map((pillar) => ({
    url: `${siteConfig.url}/${pillar.slug}`,
    lastModified: new Date(pillar.lastUpdated).toISOString(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Dynamic product routes for all 36 scraped catalog products
  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}/product/${product.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...pillarRoutes, ...productRoutes];
}

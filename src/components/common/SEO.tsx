import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getMetaTags, pageSeo } from "@/pageSeo";

export default function SEO() {
  const { pathname } = useLocation();
  const page = pageSeo[pathname.toLowerCase().replace(/\/$/, "") || "/"];

  useEffect(() => {
    if (!page) return;

    document.title = page.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", page.canonical);
    for (const [attribute, tags] of Object.entries(getMetaTags(page))) {
      for (const [key, value] of Object.entries(tags)) {
        document.querySelector(`meta[${attribute}="${key}"]`)?.setAttribute("content", value);
      }
    }
    const schema = document.getElementById("page-seo-schema");
    if (schema) schema.textContent = JSON.stringify(page.schema);
  }, [page]);

  return null;
}

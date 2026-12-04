import { createFileRoute } from "@tanstack/react-router";
import { SalesPage } from "@/components/belen/sales-page";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Belenísimo · 58 patrones de belén a ganchillo" },
      {
        name: "description",
        content:
          "Teje tu belén completo con 58 patrones de amigurumi en español, 5 cuadernos y un plan por etapas. Desde 14,99 €. Garantía de 7 días.",
      },
      { property: "og:title", content: "Belenísimo · Tu belén, figura a figura" },
      {
        property: "og:description",
        content:
          "58 patrones de belén a ganchillo en español. María, José, el Niño, animales y pueblo. Empieza por una figura y crea tu propia Navidad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalesPage,
});

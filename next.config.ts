import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  redirects: async () => [
    {
      source: "/terminos",
      destination: "/terminos-y-condiciones",
      permanent: true,
    },
    {
      source: "/privacidad",
      destination: "/politica-de-privacidad",
      permanent: true,
    },
    // Visa México retirada (dic 2026): 301/308 a la guía que responde la misma búsqueda.
    {
      source: "/visa-mexico",
      destination: "/blog/visa-mexico-peruanos-requisitos",
      permanent: true,
    },
    // Evaluación de Perfil IA descontinuada: 301 a la home (sin destino externo).
    {
      source: "/analisis-perfil-ia",
      destination: "/",
      statusCode: 301,
    },
  ],
};

export default nextConfig;

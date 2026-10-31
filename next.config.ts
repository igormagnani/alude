import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // o endereço da Vercel continua servindo o site inteiro: sem isso são dois
        // hostnames com conteúdo idêntico dividindo sinal de busca entre si
        source: "/:caminho*",
        has: [{ type: "host", value: "alude.vercel.app" }],
        destination: "https://www.aludemusic.com/:caminho*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    // orçamento por link: página estática em public/orcamento/<token>/index.html
    return [{ source: "/orcamento/:token", destination: "/orcamento/:token/index.html" }];
  },
  async headers() {
    return [{ source: "/orcamento/:caminho*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;

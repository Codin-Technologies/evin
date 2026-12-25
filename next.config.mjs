/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { serverComponentsExternalPackages: ["@electric-sql/pglite", "pg", "nodemailer"] },
  // Pages retired in the 2026 redesign: send old links to their new home.
  async redirects() {
    return [
      { source: "/learning-experience", destination: "/about/approach", permanent: true },
      { source: "/corporate-training", destination: "/about/approach", permanent: true },
      // Individual programme pages were removed: registration now goes through Contact Us.
      { source: "/programmes/:slug", destination: "/contact", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};

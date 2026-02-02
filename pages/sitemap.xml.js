export default function Sitemap() {}

export async function getServerSideProps({ res }) {
  const baseUrl = "https://connected-security.co.uk";
  const pages = ["", "/about", "/services", "/case-studies", "/faq", "/careers", "/contact", "/privacy"];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${pages.map((page) => `
      <url>
        <loc>${baseUrl}${page}</loc>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
      </url>
    `).join("")}
  </urlset>`;

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();

  return { props: {} };
}

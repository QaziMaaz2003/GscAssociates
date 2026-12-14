import type { NextConfig } from "next";

/**
 * Addresses from the original gscassociates.com site. Genealogy sites around the web link to these
 * pages, so every page we have carried over keeps working by redirecting to its new home.
 */
const legacyRedirects: [from: string, to: string][] = [
  ["/index.html", "/"],
  ["/default.html", "/"],
  ["/recordproducts.html", "/"],
  ["/WPA_CDs.html", "/#county-records"],
  ["/Shipping_cost.html", "/#shipping"],
  ["/rp_license.html", "/historical-records/license"],
  ["/T-WPA-1.html", "/#other-records"],
  ["/2_SUR_products.html", "/#other-records"],

  // County pages
  ["/BCT_Records.html", "/historical-records/bedford"],
  ["/BCT_WPA_1.html", "/historical-records/bedford"],
  ["/BCT_CCC_products.html", "/historical-records/bedford#circuit-court-records"],
  ["/BCT_CHC_products.html", "/historical-records/bedford#chancery-court-records"],
  ["/BCT_CNC_products.html", "/historical-records/bedford#county-court-records"],
  ["/BCT_DEE_products.html", "/historical-records/bedford#copies-by-e-mail"],
  ["/BCT_OTH_products.html", "/historical-records/bedford#other-records"],
  ["/BCT_ALL_1.html", "/historical-records/bedford#other-records"],
  ["/CACT_WPA_1.html", "/historical-records/cannon"],
  ["/COCT_WPA_1.html", "/historical-records/coffee"],
  ["/FCT_WPA_1.html", "/historical-records/franklin"],
  ["/GCT_WPA_1.html", "/historical-records/giles"],
  ["/LCT_WPA_1.html", "/historical-records/lincoln"],
  ["/MARCT_WPA_1.html", "/historical-records/marshall"],
  ["/MAUCT_WPA_1.html", "/historical-records/maury"],
  ["/SCT_WPA_1.html", "/historical-records/smith"],
  ["/WACT_WPA_1.html", "/historical-records/warren"],
  ["/WHCT_WPA_1.html", "/historical-records/white"],
  // Counties that are no longer offered go to the list of available counties.
  ["/CKCT_WPA_1.html", "/#county-records"],
  ["/CLCT_WPA_1.html", "/#county-records"],
  ["/CRCT_WPA_1.html", "/#county-records"],
  ["/CUCT_WPA_1.html", "/#county-records"],
  ["/MAICT_WPA_1.html", "/#county-records"],
  ["/UNCT_WPA_1.html", "/#county-records"],
  ["/VBCT_WPA_1.html", "/#county-records"],

  // Company pages
  ["/Clients.html", "/clients"],
  ["/collaboration.html", "/collaboration"],
  ["/mod_sim_anal.html", "/modeling-simulation-analysis"],
  ["/elec_lib.html", "/digital-libraries"],
  ["/products.html", "/products"],
  ["/GSC_pubs.html", "/publications"],

  // The records list used to live on its own page; it is now the home page.
  ["/historical-records", "/"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import { site } from "./site";

export type RecordProduct = {
  catalog: string;
  title: string;
  price: number;
  /** Extra line shown under the title (e.g. number of CDs or how a service works). */
  note?: string;
  /** "cd" products ship on CD-ROM, "email" products are delivered by e-mail. */
  kind: "cd" | "email";
  /** Number of CDs in the product (CD products only). Defaults to 1. Postage is based on the total CD count. */
  cds?: number;
  /** Shipping is included in the price (the all-thirty-CD Bedford set). */
  freeShipping?: boolean;
};

export type ProductGroup = {
  title: string;
  description?: string;
  indexHref?: string;
  products: RecordProduct[];
};

export type County = {
  slug: string;
  name: string;
  catalog: string;
  cds: number;
  price: number;
  image: string;
  /** Roll number of TSLA Record Group 107 the page images were prepared from. */
  roll: number;
  records: string[];
  indexNote: string;
  indexHref: string;
  /** Additional product catalogues (currently Bedford County only). */
  groups?: ProductGroup[];
};

const legacy = (path: string) => `${site.legacyUrl}/${path}`;

const cdLabel = (n: number) => (n === 1 ? "One CD-ROM" : `A set of ${["", "one", "two", "three", "four", "five", "six"][n]} CD-ROMs`);

export const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export const counties: County[] = [
  {
    slug: "bedford",
    name: "Bedford",
    catalog: "BCT-WPA-1",
    cds: 3,
    price: 13.95,
    image: "/images/products/bct-wpa-1.jpg",
    roll: 2,
    records: [
      "General Index to Deeds, Volume 1, 1808-1840",
      "Chancery Court Records, Volume 1, Part 2, 1837-1845",
      "Chancery Court Records, Volume 2, 1846-1854",
      "County Court Minutes, Volume 1, 1848-1852",
      "County Court Minutes, Volume 2, 1852-1855",
      "Marriages, 1861-1864",
      "Will Book I, 1847-1881",
      "New Hope Lutheran Church Records, 1805-1836",
      "Bible, Family and Tombstone Records",
    ],
    indexNote: "The records are fully indexed. The indexes to all of these records are available on-line.",
    indexHref: legacy("BCT_indices.html"),
    groups: [
      {
        title: "Circuit Court Records",
        indexHref: legacy("CCC_Index.html"),
        products: [
          { catalog: "BCT-CCC-1", title: "Circuit Court Minutes Jun 1840 - Apr 1857", price: 9.95, kind: "cd" },
          { catalog: "BCT-CCC-2", title: "Circuit Court Minutes Aug 1857 - Aug 1859", price: 9.95, kind: "cd" },
          {
            catalog: "BCT-CCC-3",
            title: "Circuit Court Minutes Aug 1859 - Aug 1860, Circuit Court Enrollments Aug 1861 - Aug 1867",
            price: 9.95,
            kind: "cd",
          },
          { catalog: "BCT-CCC-4", title: "Circuit Court Minutes Apr 1864 - Aug 1867", price: 9.95, kind: "cd" },
          { catalog: "BCT-CCC-5", title: "Circuit Court Minutes Dec 1867 - Apr 1871", price: 9.95, kind: "cd" },
        ],
      },
      {
        title: "Chancery Court Records",
        indexHref: legacy("CHC_Index.html"),
        products: [
          { catalog: "BCT-CHC-4", title: "Chancery Court Records, Volume 1, Part 1, 1830-1842", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-1", title: "Chancery Court Records, Volume 1, Part 2, 1837-1845", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-5", title: "Chancery Court Records, Volume 1, Part 3, 1840-1848", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-2", title: "Chancery Court Records, Volume 2, 1846-1854", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-3", title: "Chancery Court Records, Volume 3, 1854-1858", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-6", title: "Chancery Court Records, Volume 4, 1859-1865", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-7", title: "Chancery Court Records, Volume A, 1865-1868", price: 9.95, kind: "cd" },
          {
            catalog: "BCT-CHC-8",
            title: "Chancery Court Enrollment Docket Vol. B July 1848 - February 1851",
            price: 9.95,
            kind: "cd",
          },
          {
            catalog: "BCT-CHC-9",
            title: "Chancery Court Enrollment Docket Vol. D November 1848 - September 1851",
            price: 9.95,
            kind: "cd",
          },
          { catalog: "BCT-CHC-10", title: "Chancery Court Rule Docket January 1852 - March 1857", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-11", title: 'Chancery Court Enrollment Docket Vol. "1855-1856"', price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-12", title: 'Chancery Court Enrollment Docket Vol. "1856 1854 1859"', price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-13", title: "Chancery Court Minutes, Vol. B, 1868 - 1870", price: 9.95, kind: "cd" },
          { catalog: "BCT-CHC-14", title: "Chancery Court Minutes, Vol. C, 1871 - 1872", price: 9.95, kind: "cd" },
        ],
      },
      {
        title: "County Court Records",
        indexHref: legacy("CNC_Index.html"),
        products: [
          { catalog: "BCT-CNC-1", title: "County Court Minutes, Volume 1, 1848-1852", price: 9.95, kind: "cd" },
          { catalog: "BCT-CNC-2", title: "County Court Minutes, Volume 2, 1852-1855", price: 9.95, kind: "cd" },
          { catalog: "BCT-CNC-3", title: "County Court Minutes, Volume 3, 1857-1860", price: 9.95, kind: "cd" },
          { catalog: "BCT-CNC-4", title: "County Court Minutes, Volume A, 1863-1866", price: 9.95, kind: "cd" },
          { catalog: "BCT-CNC-5", title: "County Court Minutes, Volume B, 1866-1869", price: 9.95, kind: "cd" },
          { catalog: "BCT-CNC-6", title: "County Court Minutes, Volume C, 1869-1872", price: 9.95, kind: "cd" },
          { catalog: "BCT-CNC-7", title: "County Court Minutes, Volume D, 1872-1874", price: 9.95, kind: "cd" },
        ],
      },
      {
        title: "Deeds",
        products: [
          { catalog: "BCT-DEI-1", title: "Deed Index, Volume 1, 1807-1840", price: 5.95, kind: "cd" },
          { catalog: "BCT-DEI-2", title: "Deed Index, Volume 2, 1840-1875", price: 5.95, kind: "cd" },
          { catalog: "BCT-DEI-4", title: "Deed Index, Volume 1 and Volume 2", note: "Two CDs", price: 9.95, kind: "cd", cds: 2 },
        ],
      },
      {
        title: "Other records",
        products: [
          {
            catalog: "BCT-OTH-1",
            title: "Earliest Marriage and Will Records; Church, Bible, Family, and Tombstone Records",
            price: 9.95,
            kind: "cd",
          },
          { catalog: "BCT-TAL-1", title: "Early Tax Lists, 1812-1839", price: 9.95, kind: "cd" },
          {
            catalog: "BCT-ALL-1",
            title: "All thirty Bedford County, Tennessee CD-ROM products",
            note: "When purchasing all thirty CDs at one time, a special discounted price applies. This price includes free shipping.",
            price: 150,
            kind: "cd",
            cds: 30,
            freeShipping: true,
          },
        ],
      },
      {
        title: "Copies by e-mail",
        description: "Delivered by e-mail as JPEG image(s). These services typically take only 1 business day.",
        products: [
          {
            catalog: "BCT-COU-1",
            title: "An electronic copy of a single Bedford County, Tennessee Court Record",
            note: "Sent to you by e-mail as JPEG image(s) of the pages from the court record book. A copy of a record in any court record book listed above is available. All pages of the record that start on the given page are included for one price.",
            price: 2,
            kind: "email",
          },
          {
            catalog: "BCT-DEE-1",
            title: "An electronic copy of a single Bedford County, Tennessee Deed",
            note: "Sent to you by e-mail as JPEG image(s) of the pages from the deed book. Only copies of deeds in Books A (1808) - III (1872) are available.",
            price: 2,
            kind: "email",
          },
          {
            catalog: "BCT-DEI-3",
            title: "Search Bedford County, Tennessee Deed Indices Volumes 1 and 2 (1807 - 1875) for a single individual",
            note: "The results are returned to you by e-mail.",
            price: 5,
            kind: "email",
          },
        ],
      },
    ],
  },
  {
    slug: "cannon",
    name: "Cannon",
    catalog: "CACT-WPA-1",
    cds: 2,
    price: 11.95,
    image: "/images/products/cact-wpa-1.jpg",
    roll: 8,
    records: [
      "Record of Wills, Book A 1836-1895",
      "Deed Index, Vol. 1, Direct & Reverse, 1836-1897",
      "Marriage Records, Volume 6, 1850-1866",
      "Bible, Family & Tombstone Records, undated",
    ],
    indexNote:
      "The first three sets of records as well as parts of the fourth set are fully indexed. The indexes to some of these records are available on-line.",
    indexHref: legacy("CACT_indices.html"),
  },
  {
    slug: "coffee",
    name: "Coffee",
    catalog: "COCT-WPA-1",
    cds: 2,
    price: 11.95,
    image: "/images/products/coct-wpa-1.jpg",
    roll: 13,
    records: [
      "Will Book, Vol. 1 1833-1860",
      "County Court Minutes, Vol. 1 1836-1841",
      "Marriage Records, Vol. 1 1853-1862",
      "Marriage Records, Vol. 2 1863-1870",
      "Marriage Records, Vol. 3 1870-1886",
      "Bonds and Settlements 1858-1868",
      "Bible, Family & Tombstone Records",
    ],
    indexNote: "The records are fully indexed. The indexes to these records are available on-line.",
    indexHref: legacy("COCT_indices.html"),
  },
  {
    slug: "franklin",
    name: "Franklin",
    catalog: "FCT-WPA-1",
    cds: 4,
    price: 15.95,
    image: "/images/products/fct-wpa-1.jpg",
    roll: 20,
    records: [
      "Franklin County Record Book, Volume A, 1808-1810",
      "Franklin County Will Book Volume 1-2, 1808-1876",
      "Franklin County, County Court Minutes, Volume 2, Part 1, 1832-1834, May Term 1832",
      "Franklin County Court of Pleas and Quarter Sessions, 1832-1837, Part 2, (1834-1837)",
      "Franklin County Settlement B, Volume 1, 1837 - 1843",
      "Franklin County Marriage Records, 1838-1875",
    ],
    indexNote: "The records are fully indexed. The indexes to some of these records are available on-line.",
    indexHref: legacy("FCT_indices.html"),
  },
  {
    slug: "giles",
    name: "Giles",
    catalog: "GCT-WPA-1",
    cds: 6,
    price: 19.95,
    image: "/images/products/gct-wpa-1.jpg",
    roll: 22,
    records: [
      "General Index to Deeds, Book A, 1810-1859",
      "County Court Minute Book B, 1813-1815",
      "County Court Minute Book C, 1816-1817",
      "County Court Minute Book H, Parts I & II, 1823-1825",
      "Court of Pleas & Quarter Sessions, Minute Book 1, 1825-1827",
      "County Court Minutes 1833",
      "Miscellaneous Wills 1830-1857",
      "Marriage Records, Volume 2, 1865-1870",
      "First Presbyterian Church & Masonic Hall, Pulaski, Tennessee 1828-1830",
      "First Presbyterian Church & Masonic Hall, Pulaski, Tennessee 1843-1885",
      "Minutes of Trustees and Building Committee of Pisgah (Methodist) Church (no index)",
    ],
    indexNote:
      "The records are fully indexed (except for the last set). The indexes to some of these records are available on-line.",
    indexHref: legacy("GCT_indices.html"),
  },
  {
    slug: "lincoln",
    name: "Lincoln",
    catalog: "LCT-WPA-1",
    cds: 2,
    price: 11.95,
    image: "/images/products/lct-wpa-1.jpg",
    roll: 8,
    records: [
      "Court of Pleas and Quarter Sessions Minute Book, 1810 (not indexed)",
      "Court of Pleas and Quarter Sessions Minute Book, 1814-1817",
      "Church Records",
      "Minute Docket Book, Volume 1811-1812",
      "Marriage Records, 1823-1828 and 1838-1866",
      "Marriage Records, 1838-1860",
      "Wills and Inventories, 1810-1824",
      "Will Book 1827-1850",
    ],
    indexNote:
      "The records except for the first set are fully indexed. The indexes to some of these records are available on-line.",
    indexHref: legacy("LCT_indices.html"),
  },
  {
    slug: "marshall",
    name: "Marshall",
    catalog: "MARCT-WPA-1",
    cds: 1,
    price: 9.95,
    image: "/images/products/marct-wpa-1.jpg",
    roll: 57,
    records: [
      "County Court Minutes, Volume. A, 1836-1840",
      "Will Book A, 1835-1855",
      "Marriage Bonds, Volume 1, 1838-1849",
      "Marriage Bonds, Volume 2, 1849-1865",
    ],
    indexNote: "The records are fully indexed. The indexes to these records are available on-line.",
    indexHref: legacy("MARCT_indices.html"),
  },
  {
    slug: "maury",
    name: "Maury",
    catalog: "MAUCT-WPA-1",
    cds: 2,
    price: 11.95,
    image: "/images/products/mauct-wpa-1.jpg",
    roll: 58,
    records: [
      "General Index to Deeds, Volume 1, 1807-1843",
      "County Court Minutes, 1808-1809",
      "Circuit Court Minute Book, Volume A, 1810-1815",
      "Circuit Court Minute Book, 1817-1821",
      "Chancery Court Minute Book, 1823-1829",
      "Wills and County Court Minutes, Volume 1 Book B, 1810-1825",
      "Church records: History of Zion (Presbyterian) Church, 1806-1858",
      "Church records: History of St. Peters Episcopal Church",
      "Church records: St. Peters Church, Columbia TN, Records, 1828-1890",
      "Church records: St. Peters Church, Columbia TN, Minutes, 1914-1919",
      "Bible, Family, and Tombstone Records",
    ],
    indexNote: "The records are fully indexed. The indexes to these records are available on-line.",
    indexHref: legacy("MAUCT_indices.html"),
  },
  {
    slug: "smith",
    name: "Smith",
    catalog: "SCT-WPA-1",
    cds: 5,
    price: 17.95,
    image: "/images/products/sct-wpa-1.jpg",
    roll: 78,
    records: [
      "Court of Pleas and Quarter Sessions, Minute Book, 1799-1800",
      "Court of Pleas and Quarter Sessions, Minute Book, 1808-1811",
      "County Court Minute Book, 1799-1804-1835",
      "County Court Minute Book, 1813-1815",
      "County Court Minute Book, 1815-1817",
      "County Court Minute Book, Volume 8, 1819-1820",
      "County Court Minute Book, Volume 9, 1820-1822",
      "County Court Minute Book, Volume 10, 1822-1824",
      "Wills and Inventories, 1812-1814",
      "Wills and Inventories, 1814-1816",
      "Will Book No. 4, 1816-1820",
      "Will Book, No. 5, 1805-1809",
      "Will Book No. 6, 1820-1823",
      "Bible and Tombstone Records",
      "Dixon Creek Baptist Church, Minutes 1799-1807",
      "Dixon Creek Baptist Church Minutes, 1799-1853",
      "Dixon Creek Baptist Church Minutes, 1807-1811",
      "Dixon Creek Baptist Church Minutes, 1812-1818",
      "Round Lick Baptist Association Minutes, Bildad Meeting House, 1866",
      "United Baptist Section Minutes, 1838-1850",
    ],
    indexNote: "The records are fully indexed. The indexes to these records are available on-line.",
    indexHref: legacy("SCT_indices.html"),
  },
  {
    slug: "warren",
    name: "Warren",
    catalog: "WACT-WPA-1",
    cds: 3,
    price: 13.95,
    image: "/images/products/wact-wpa-1.jpg",
    roll: 83,
    records: [
      "Deeds, Book A 1808-1818",
      "Deeds, Book B; Parts I & II 1812-1819",
      "Deeds, Book C 1818-1820",
      "Deeds, Book E 1823-1826",
      "Inventories, Sale Bills, Statements, etc., Book 1, Parts I & II 1827-1844",
      "Marriage License Records, Vol. A 1852-1864",
    ],
    indexNote: "The records are fully indexed. The indexes are available on-line.",
    indexHref: legacy("WACT_indices.html"),
  },
  {
    slug: "white",
    name: "White",
    catalog: "WHCT-WPA-1",
    cds: 5,
    price: 17.95,
    image: "/images/products/whct-wpa-1.jpg",
    roll: 89,
    records: [],
    indexNote: "All records are fully indexed. The indexes to these records are available on-line.",
    indexHref: legacy("WHCT_indices.html"),
  },
];

export const getCounty = (slug: string) => counties.find((c) => c.slug === slug);

export const countyCdLabel = (county: County) => cdLabel(county.cds);

/** Products delivered by e-mail that apply to all of the Tennessee county records. */
export const emailServices: RecordProduct[] = [
  {
    catalog: "T-WPA-1",
    title: "An electronic copy of a single record from any of the WPA transcriptions",
    note: "Sent to you by e-mail as JPEG image(s) of the page(s). A copy of any record from any publication listed on this page is available now. All pages of the record that start on (or before) the page listed in the index are included for one price. This service typically takes less than 1 business day.",
    price: 2,
    kind: "email",
  },
];

/** Surveys of the Second Surveyor's District of Tennessee. */
export const surveyServices: RecordProduct[] = [
  {
    catalog: "2-SUR-1",
    title: "Search the index of the Surveys of the Second Surveyor's District (1808 - 1825) for a single individual",
    note: "The results are returned to you by e-mail. This service typically takes only 1 business day.",
    price: 5,
    kind: "email",
  },
  {
    catalog: "2-SUR-2",
    title: "An electronic copy of a single survey of the Second Surveyor's District",
    note: "Sent to you by e-mail as JPEG image(s) of the page(s) from the survey book. This service typically takes only 1 business day.",
    price: 2,
    kind: "email",
  },
];

export const legacyLinks = {
  indexes: legacy("indices.html"),
  secondDistrictIntro: legacy("Second_District.html"),
  sampleVolume: legacy("DEI_1/index.htm"),
  tsla: "https://sos.tn.gov/tsla",
};

/** The WPA CD set for a county, as an orderable product. */
export function countyProduct(county: County): RecordProduct {
  return {
    catalog: county.catalog,
    title: `${county.name} County, Tennessee Records, Transcriptions and Indexes Prepared by the WPA`,
    price: county.price,
    kind: "cd",
    cds: county.cds,
  };
}

/** Every product that can be ordered, keyed by catalog number. */
const catalogue = new Map<string, RecordProduct>(
  [
    ...counties.map(countyProduct),
    ...counties.flatMap((c) => c.groups?.flatMap((g) => g.products) ?? []),
    ...emailServices,
    ...surveyServices,
  ].map((p) => [p.catalog, p]),
);

export const findProduct = (catalog: string) => catalogue.get(catalog);

/** Number of CDs a product contributes to the postage calculation. */
export const cdsOf = (product: RecordProduct) => (product.kind === "cd" ? (product.cds ?? 1) : 0);

/** Builds a mailto link that pre-fills an order request for a product. */
export function orderMailto(product: { catalog: string; title: string; price: number }) {
  const subject = `Order request: ${product.catalog}`;
  const body = [
    "Hello GSC Associates,",
    "",
    "I would like to order the following item:",
    `${product.catalog} - ${product.title} (${formatPrice(product.price)})`,
    "",
    "Quantity: 1",
    "Name:",
    "Shipping address:",
    "",
    "Thank you.",
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

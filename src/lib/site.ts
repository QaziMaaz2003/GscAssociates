export const site = {
  name: "GSC Associates",
  description:
    "GSC Associates is a Service Disabled Veteran Owned Small Business (SDVOSB) that specializes in innovation in systems engineering and in research and development.",
  phone: "+1-970-333-0802",
  phoneHref: "tel:+19703330802",
  email: "info@gscassociates.com",
  emailHref: "mailto:info@gscassociates.com",
  street: "2727 Xanthia Court",
  city: "Denver, CO 80238-2611",
  brochure: "/downloads/GSC-Brochure.pdf",
  capabilitiesBriefing: "/downloads/GSC-Capabilities-Briefing.ppt",
  /** Base URL of the original website, used for legacy resources (online indexes, sample volumes). */
  legacyUrl: "http://www.gscassociates.com",
} as const;

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; children: NavLink[]; /** Path prefix that marks the group as active. */ match?: string };
export type NavItem = NavLink | NavGroup;

/** The historical record products are the focus of the site; company information lives in the footer. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Historical Records",
    match: "/historical-records",
    children: [
      {
        label: "Tennessee County Records",
        href: "/#county-records",
        description: "WPA transcriptions and indexes on CD-ROM",
      },
      {
        label: "Bedford County Original Records",
        href: "/historical-records/bedford",
        description: "Court records, deeds and more",
      },
      {
        label: "Copies by E-mail",
        href: "/#other-records",
        description: "Individual records and survey copies",
      },
      {
        label: "License Agreement",
        href: "/historical-records/license",
        description: "Please review before ordering",
      },
    ],
  },
  { label: "Ordering & Shipping", href: "/#ordering" },
];

/** Build an Unsplash image URL for a photo id. */
export function unsplash(id: string, width = 1600) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const photos = {
  engineerLab: unsplash("1581091226825-a6a2a5aee158"),
  teamMeeting: unsplash("1521737604893-d14cc237f11d"),
  stickyNotes: unsplash("1552664730-d307ca884978"),
  laptopsTable: unsplash("1519389950473-47ba0277781c"),
  dashboard: unsplash("1551288049-bebda4e38f71"),
  earthNight: unsplash("1451187580459-43490279c0fa"),
  earthOrbit: unsplash("1446776811953-b23d57bd21aa"),
  roundLibrary: unsplash("1524995997946-a1c2e315a42f"),
  libraryShelves: unsplash("1507842217343-583bb7270b66"),
  libraryHall: unsplash("1481627834876-b7833e8f5570"),
  cardCatalog: unsplash("1569235186275-626cb53b83ce"),
  pagesWall: unsplash("1457369804613-52c61a468e7d"),
  openBook: unsplash("1456513080510-7bf3a84b82f8"),
  bookSpines: unsplash("1495446815901-a7297e633e8d"),
  presentation: unsplash("1542744173-8e7e53415bb0"),
  port: unsplash("1494412574643-ff11b0a5c1c3"),
  codeLaptop: unsplash("1517694712202-14dd9538aa97"),
  circuit: unsplash("1518770660439-4636190af475"),
  blueprint: unsplash("1503387762-592deb58ef4e"),
  documents: unsplash("1454165804606-c3d57bc86b40"),
} as const;

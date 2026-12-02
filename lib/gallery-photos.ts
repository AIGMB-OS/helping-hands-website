import { programs } from "@/lib/programs";

export type GalleryPhoto = {
  src: string;
  alt: string;
  group: string;
  href?: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  ...programs.map((p) => ({
    src: p.detailImage,
    alt: p.name,
    group: p.group,
    href: `/programs#${p.slug}`,
  })),
  {
    src: "/hero.jpg",
    alt: "Volunteers handing over a box of donated food",
    group: "community",
  },
  {
    src: "/images/get-help-photo.jpg",
    alt: "Volunteers pack groceries for neighbors",
    group: "community",
  },
  {
    src: "/images/community-spotlight-photo.jpg",
    alt: "Volunteer handing a backpack to a child",
    group: "community",
  },
];

export const galleryGroupLabels: Record<string, string> = {
  food: "Food and goods",
  families: "Families and schools",
  care: "Practical care",
  network: "Partners and network",
  fundraising: "Fundraising",
  community: "Community service",
};
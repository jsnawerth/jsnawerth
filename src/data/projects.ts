export type Project = {
  title: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  description?: string;
};

export const projects: Project[] = [
  {
    title: "Responsive Club",
    href: "/demos/responsive-club/club.html",
    image: "/resources/img/responsive-club.png",
    alt: "Buddy Golf Club responsive website preview",
    width: 880,
    height: 440,
  },
  {
    title: "Phrase Generator",
    href: "/demos/phrase-gen/index.html",
    image: "/resources/img/phrase-gen.png",
    alt: "Daily inspiration phrase generator preview",
    width: 878,
    height: 439,
  },
  {
    title: "Business Site",
    href: "/demos/business-site/business.html",
    image: "/resources/img/responsive-business.png",
    alt: "Cojones coffee business website preview",
    width: 854,
    height: 427,
  },
  {
    title: "Colmar Academy",
    href: "/demos/capstone_colmar/colmar-academy.html",
    image: "/resources/img/colmar-academy.png",
    alt: "Colmar Academy website preview",
    width: 924,
    height: 462,
  },
  {
    title: "Web Style Guide",
    href: "/demos/web-style-guide/style-guide.html",
    image: "/resources/img/web-style.png",
    alt: "Website style guide preview",
    width: 918,
    height: 459,
  },
  {
    title: "E-Commerce Product List",
    href: "/demos/ecommerce/index.html",
    image: "/resources/img/ecommerce.png",
    alt: "E-commerce storefront homepage with product categories",
    width: 1440,
    height: 720,
    description:
      "A responsive product catalog with category filtering, search, grid and list views, a wishlist, and a cart saved in local storage. Checkout is a front-end demonstration, not payment processing.",
  },
];

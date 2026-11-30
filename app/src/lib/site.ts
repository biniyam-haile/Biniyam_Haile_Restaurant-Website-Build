import { RESTAURANT } from "@contracts/restaurant";

export { RESTAURANT };

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/reservations", label: "Reservations" },
  { to: "/about", label: "About Us" },
  { to: "/gallery", label: "Gallery" },
] as const;

export const HOURS = [
  { days: "Monday – Saturday", time: "5:00 PM – 11:00 PM" },
  { days: "Sunday", time: "5:00 PM – 9:00 PM" },
] as const;

export const AWARDS = [
  { title: "Culinary Excellence Award", year: "2022", source: null },
  { title: "Restaurant of the Year", year: "2023", source: null },
  {
    title: "Best Fine Dining Experience",
    year: "2023",
    source: "Foodie Magazine",
  },
] as const;

export const REVIEWS = [
  {
    quote: "Exceptional ambiance and unforgettable flavors.",
    source: "Gourmet Review",
  },
  {
    quote: "A must-visit restaurant for food enthusiasts.",
    source: "The Daily Bite",
  },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "/images/gallery-cafe-interior.webp",
    alt: "The main dining room of Café Fausse with chandeliers and white tablecloths",
    caption: "The Main Dining Room",
    tag: "Interior",
  },
  {
    src: "/images/home-cafe-fausse.webp",
    alt: "Café Fausse dining room set for evening service",
    caption: "Evening Service",
    tag: "Interior",
  },
  {
    src: "/images/gallery-ribeye-steak.webp",
    alt: "Ribeye steak plated with seasonal vegetables and rosemary",
    caption: "Ribeye Steak, Prime Cut",
    tag: "From the Kitchen",
  },
  {
    src: "/images/gallery-special-event.webp",
    alt: "A candlelit private event in the grand hall at Café Fausse",
    caption: "Private Events in the Grand Hall",
    tag: "Events",
  },
] as const;

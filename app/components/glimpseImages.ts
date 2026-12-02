import type { StaticImageData } from "next/image";
import worship1 from "../../public/images/worship1.jpg";
import greeting1 from "../../public/images/Greeting1.jpg";
import children1 from "../../public/images/children1.jpg";
import event1 from "../../public/images/event1.jpg";
import bishopHug from "../../public/images/Bishophug.jpg";
import newimage2 from "../../public/images/newimage2.jpg";
import newimage3 from "../../public/images/newimage3.jpg";
import newimage4 from "../../public/images/newimage4.jpg";
import newimage5 from "../../public/images/newimage5.jpg";
import newimage15 from "../../public/images/newimage15.jpg";
import newimage17 from "../../public/images/newimage17.jpg";

/**
 * "A glimpse of us" photos, in grid order — the first is the featured tile.
 * Statically imported so Next knows their dimensions and can generate a blur-up
 * placeholder (same rationale as `eventImages`).
 */
export const glimpseImages: { src: StaticImageData; alt: string }[] = [
  {
    src: newimage5,
    alt: "The congregation on their feet celebrating during a praise night service",
  },
  {
    src: newimage15,
    alt: "Two members smiling as they arrive at the church gate for a service",
  },
  {
    src: newimage3,
    alt: "A group of members posing for a photo during a church gathering",
  },
  {
    src: newimage4,
    alt: "The school band lined up outside to welcome arriving guests at a church event",
  },
  {
    src: newimage17,
    alt: "Two members sharing a warm embrace during a praise night service",
  },
];

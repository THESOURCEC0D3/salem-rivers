import type { StaticImageData } from "next/image";
import event1 from "../../public/images/Event1.jpeg";
// q2-thanksgiving.jpeg is the 2 August flyer (restored from git after
// Thanksgiving.jpeg was deleted); thanksgiving.jpg is the 6 December one.
// Two different services: don't swap one for the other.
import q2Thanksgiving from "../../public/images/q2-thanksgiving.jpeg";
import q3Thanksgiving from "../../public/images/thanksgiving.jpg";
import picnicHangout from "../../public/images/picnichangout.jpeg";
import superConquestNight from "../../public/images/superconquestnight.jpg";
import campusOutreach from "../../public/images/Event2.jpeg";
import spamic from "../../public/images/spamic.jpeg";
import letTheFireFall from "../../public/images/let-the-fire-fall-event.jpeg";
import womenConference from "../../public/images/women-ministry-event.jpeg";
import worshipExperience from "../../public/images/worship-experience.jpeg";
import teensSummit from "../../public/images/teens-conference.jpg";
import igniteRevival from "../../public/images/ignite-revival.jpeg";
import goingBeyond from "../../public/images/going-beyond-your-fathers-event.jpeg";
import salemOutpouring from "../../public/images/soc1.jpg";

/**
 * Real event flyer images, keyed by event id (see `church.events`).
 * Statically imported so Next knows their dimensions (no crop, blur-up placeholder).
 * Add an entry here when a real flyer lands; events without one fall back to a placeholder.
 */
export const eventImages: Record<string, StaticImageData> = {
  // Upcoming, in the order they appear in `church.events.upcoming`.
  "teens-picnic-hangout": picnicHangout,
  "salem-super-conquest-night": superConquestNight,

  // PAST events. Nothing below needs moving or renaming when an event is
  // retired — UpcomingEvents and PastEvents read this same map by id, so a
  // flyer keeps showing as long as the entry keeps its id.
  "q3-thanksgiving": q3Thanksgiving,
  "salem-outpouring-conference": salemOutpouring,
  "spamic-batch-2": spamic,
  "going-beyond-your-fathers": goingBeyond,
  "ignite-revival": igniteRevival,
  "teens-summit": teensSummit,
  "annual-women-conference": womenConference,
  "worship-experience": worshipExperience,
  "let-the-fire-fall": letTheFireFall,
  "q2-thanksgiving": q2Thanksgiving,
  "salem-campus-outreach": campusOutreach,
  "covenant-week": event1,
};

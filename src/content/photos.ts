import type { PhotoDetails } from "@/types/gallery";

/**
 * Every photograph `npm run photos:import` looks for, as "folder/filename". A photo appears on the
 * website once it is imported, in the order of this list. See docs/photo-import-guide.md.
 *
 * Name nobody but Angela here without that person's approval. The photos marked `later` have no
 * file yet, so correct their words when they arrive. See docs/future-enhancements.md.
 */
export const photoDetails: Record<string, PhotoDetails> = {
  "about/headshot": {
    caption: "Angela Bonsol",
    alt: "Angela Bonsol with long, dark wavy hair, wearing a pale floral dress against a white background",
    position: "50% 1%",
    widePosition: "50% 0%",
  },
  "about/new-york": {
    caption: "New York",
    alt: "Angela Bonsol smiling on a New York pier in a white dress and a red, white and blue stole, with the Brooklyn Bridge behind",
    // Brings Angela closer: from the original, so nothing is enlarged.
    crop: { left: 0.11, top: 0.3, width: 0.76, height: 0.6333 },
    position: "50% 88%",
  },
  "about/signature": { caption: "Signature", alt: "Angela’s signature", later: true },

  "floramorie/floramorie-website": {
    caption: "Floramorie",
    alt: "The Floramorie homepage: its name with a pink carnation in place of the M’s stem, and the words “Create. Build. Bloom.”",
    // Leaves out a sliver of the desktop below the browser window.
    crop: { left: 0, top: 0, width: 1, height: 0.99 },
  },

  "leadership/pace-wit-eboard-01": {
    caption: "With Pace Women in Tech",
    alt: "A large, smiling group in a classroom, in front of a slide for a Women in Tech hackathon",
    position: "50% 80%",
  },
  "leadership/pace-wit-eboard-02": {
    caption: "The executive board",
    alt: "Four people seated in a row, each with another person behind resting their chin on the seated person’s head",
    position: "50% 20%",
  },
  "leadership/pace-wit-president-01": {
    caption: "As President of Pace Women in Tech",
    alt: "Angela Bonsol as President of Pace Women in Tech",
    later: true,
  },
  "leadership/pace-wit-event-01": {
    caption: "A Pace Women in Tech event",
    alt: "An event held by Pace Women in Tech",
    later: true,
  },
  "leadership/pace-wit-event-02": {
    caption: "A Pace Women in Tech event",
    alt: "Another event held by Pace Women in Tech",
    later: true,
  },
  "leadership/pace-wit-group-01": {
    caption: "Pace Women in Tech",
    alt: "Group photograph of Pace Women in Tech",
    later: true,
  },

  "leadership/judging-2023": {
    caption: "Judging Sunflower Hack",
    note: "2023",
    alt: "Judging at Sunflower Hack in 2023",
    later: true,
  },
  "leadership/judging-2023-02": {
    caption: "Judging Sunflower Hack",
    note: "2023",
    alt: "Another moment of judging at Sunflower Hack in 2023",
    later: true,
  },
  "leadership/sunflower-hack-2021": {
    caption: "Together online",
    note: "2021",
    alt: "A video call with a grid of about thirty participants, one of them sharing a slide of instructions",
    // The part left out lists the participants’ names.
    crop: { left: 0.203, top: 0.085, width: 0.785, height: 0.89 },
  },
  "leadership/sunflower-hack-2021-team": {
    caption: "The organizing team",
    note: "2021",
    alt: "Portraits of the four organizers on lavender, with Angela Bonsol as Event Director",
  },
  "leadership/sunflower-hack-2020": {
    caption: "At Sunflower Hack",
    note: "2020",
    alt: "Angela Bonsol and four others in black Sunflower Hack shirts, posing in a large frame decorated with sunflowers",
    position: "50% 40%",
  },
  "leadership/sunflower-hack-2020-team": {
    caption: "The Sunflower Hack team",
    note: "2020",
    alt: "The team behind Sunflower Hack in 2020",
    later: true,
  },

  // Never name the students here without their approval.
  "leadership/peer-mentor-2018-01": {
    caption: "Peer mentoring",
    note: "2018",
    alt: "Angela Bonsol and another person standing side by side in a classroom, smiling",
    position: "50% 40%",
  },
  "leadership/peer-mentor-2019-01": {
    caption: "Peer mentoring",
    note: "2019",
    alt: "Angela Bonsol taking a selfie with two people behind who are giving a thumbs up",
  },
  "leadership/peer-mentor-2019-02": {
    caption: "A welcome meeting",
    note: "2019",
    alt: "Angela Bonsol and another person beside a slide that reads “Pace Women In Tech, Welcome Meeting”",
  },

  "leadership/women-impact-tech-2024-01": {
    caption: "With a fellow attendee",
    note: "2024",
    alt: "Angela Bonsol taking a selfie with another attendee in front of a pink and purple Women Impact Tech banner",
    position: "50% 70%",
  },
  "leadership/women-impact-tech-2023-01": {
    caption: "At Women Impact Tech",
    note: "2023",
    alt: "Angela Bonsol holding a coffee beside a Women Impact Tech sign on a wall of greenery",
    maxSize: 800,
  },
  "leadership/women-impact-tech-2023-02": {
    caption: "With fellow attendees",
    note: "2023",
    alt: "Angela Bonsol and two other attendees on either side of the Women Impact Tech sign",
    maxSize: 800,
  },
  "leadership/scientista-2019-01": {
    caption: "At the Scientista Symposium",
    note: "2019",
    alt: "Angela Bonsol standing among Scientista signs, one reading “This is what a Scientista looks like”",
  },
  "leadership/scientista-2019-02": {
    caption: "With fellow attendees",
    note: "2019",
    alt: "Angela Bonsol and two other attendees holding Scientista signs",
  },
  "leadership/hackher413-2019-01": {
    caption: "Hack(H)er413",
    note: "2019",
    alt: "The Hack(H)er413 hackathon in 2019",
    later: true,
  },
  "leadership/hackher413-2019-02": {
    caption: "“I beelong!”",
    note: "2019",
    alt: "Angela Bonsol and two others with a photo frame reading “I beelong!”, in front of a UMass Amherst backdrop",
    maxSize: 1200,
  },
  "leadership/hackher413-2019-03": {
    caption: "By the paper bee",
    note: "2019",
    alt: "Angela Bonsol and two others inside the “I beelong!” frame, in front of a large bee made of paper squares",
    position: "50% 75%",
    maxSize: 1000,
  },

  "cats/tasha-thor-loki": {
    caption: "Tasha, Thor and Loki",
    alt: "Three cats looking down from the top of a dark cabinet: Tasha, black; Thor, gray and white with one paw raised; and Loki, a tabby",
    position: "50% 5%",
  },
  "cats/thor-01": {
    caption: "Thor",
    alt: "Thor, a gray and white cat with yellow eyes, reaching up toward the camera with both paws",
    position: "50% 30%",
  },
  "cats/thor-02": {
    caption: "Thor",
    alt: "Thor lounging on a tan leather armchair with one leg stretched out",
    position: "50% 45%",
  },
  "cats/loki-01": {
    caption: "Loki",
    alt: "Loki, a brown tabby with a white muzzle, lying on a carpet and looking back at the camera",
    position: "50% 60%",
  },
  "cats/loki-02": {
    caption: "Loki",
    alt: "Loki resting in the sun with eyes closed",
    position: "50% 30%",
  },
  "cats/tasha-01": {
    caption: "Tasha",
    alt: "Tasha, a black cat with golden eyes and a pink collar, looking into the camera",
    position: "50% 30%",
    // Her tag has a telephone number.
    maxSize: 1000,
  },
  "cats/tasha-02": {
    caption: "Tasha",
    alt: "Tasha sitting upright in a gray cat tree",
    position: "50% 10%",
  },
  // In memory of both. The dates are of their passing.
  "cats/trixie-01": {
    caption: "Trixie",
    note: "In loving memory · August 2025",
    alt: "Trixie, a black and white cat with green eyes, sitting on a carpet and looking up",
    position: "50% 30%",
  },
  "cats/jackie-01": {
    caption: "Jackie",
    note: "In loving memory · October 2025",
    alt: "Jackie, a black and white cat with a pink nose, resting on a pale blue bed",
    position: "50% 60%",
  },

  "handmade/cards": { caption: "Handmade cards", alt: "Handmade greeting cards", later: true },
  "handmade/cards-02": {
    caption: "Handmade cards",
    alt: "More handmade greeting cards",
    later: true,
  },
  "handmade/cards-03": {
    caption: "Handmade cards",
    alt: "A third view of handmade greeting cards",
    later: true,
  },
  "handmade/cricut": {
    caption: "Cricut projects",
    alt: "A project cut with a Cricut machine",
    later: true,
  },
  "handmade/floral": { caption: "Floral crafts", alt: "A handmade floral craft", later: true },
  "handmade/stationery": { caption: "Stationery", alt: "Handmade stationery", later: true },

  "music/singing": { caption: "Singing", alt: "Angela Bonsol singing", later: true },
  "music/singing-02": {
    caption: "Singing",
    alt: "Another photograph of Angela Bonsol singing",
    later: true,
  },
};

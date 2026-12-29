export const music = {
  introduction: "Start both loops, then slide between them.",
  explanation: {
    title: "The math behind the mix",
    topics: [
      {
        title: "The flower",
        formulas: ["r = a × cos(4θ)", "x = r × cos(θ)", "y = r × sin(θ)"],
        text: "The flower is a rose curve. As the angle θ sweeps once around the circle, the distance from the center follows a cosine. Because 4 is even, the curve has twice that many petals: eight. The display layers 18 copies: nine sizes, each drawn twice and turned slightly in opposite directions.",
      },
      {
        title: "The knobs",
        formulas: ["angle = 270° × volume − 135°"],
        text: "Each knob stores one number from 0 to 1. The formula turns it into an angle, so silence points to 7 o’clock, half volume points straight up, and full volume points to 5 o’clock.",
      },
      {
        title: "The crossfader",
        formulas: ["0 = Deck A", "1 = Deck B"],
        text: "The crossfader is also one number from 0 to 1. At 0 the mix is all Deck A, at 1 it is all Deck B, and in the middle the two share it evenly.",
      },
    ],
  },
} as const;

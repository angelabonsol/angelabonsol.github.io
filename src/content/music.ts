export const music = {
  introduction: "Start both loops, then slide between them.",
  explanation: {
    title: "The math behind the mix",
    topics: [
      {
        title: "Beat synchronization",
        formulas: ["seconds per beat = 60 ÷ BPM", "60 ÷ 96 = 0.625 seconds"],
        text: "Tempo is measured in beats per minute, so dividing 60 seconds by it gives the length of one beat. Four beats make a bar of 2.5 seconds, and eight bars make a loop of exactly 20. Both decks read their place in the loop from one shared clock, so whichever you start second joins on the beat.",
      },
      {
        title: "Equal-power crossfading",
        formulas: ["gain A = cos(x × π ÷ 2)", "gain B = sin(x × π ÷ 2)", "cos² + sin² = 1"],
        text: "The crossfader is a number x from 0 to 1. Turning one deck down as fast as the other goes up would leave a dip in the middle. Loudness follows power, which is gain squared, and the squares of sine and cosine always add up to 1. At the center each deck plays at about 71%, so two different tracks sound about as loud together as either does alone.",
      },
      {
        title: "Digital sound synthesis",
        formulas: ["frequency = 440 × 2^((note − 69) ÷ 12)"],
        text: "There are no recordings here: your browser builds every sound. An oscillator repeats a wave, and how often it repeats each second is its frequency, which we hear as pitch. An envelope shapes the volume over time, so the same wave can be a sharp pluck or a slow swell. A filter then removes some frequencies, which is how plain noise becomes a hi-hat or a clap.",
      },
      {
        title: "The flower",
        formulas: ["r = a × cos(4θ)", "x = r × cos(θ)", "y = r × sin(θ)"],
        text: "The flower is a rose curve. As the angle θ sweeps once around the circle, the distance from the center follows a cosine. Because 4 is even, the curve has twice that many petals: eight. The display layers 18 copies: nine sizes, each drawn twice and turned slightly in opposite directions.",
      },
    ],
  },
} as const;

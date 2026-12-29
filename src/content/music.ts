export interface Formula {
  text: string;
  /** How a screen reader says it. */
  spoken: string;
}

export interface MathTopic {
  id: "geometry" | "motion" | "mixing" | "beat";
  title: string;
  formulas: readonly Formula[];
  paragraphs: readonly string[];
  /** Terms or values explained one by one. */
  table?: { label: string; rows: readonly (readonly [term: string, meaning: string])[] };
}

interface MusicContent {
  introduction: string;
  explanation: { title: string; topics: readonly MathTopic[] };
}

export const music: MusicContent = {
  introduction: "Start both loops, then slide between them.",
  explanation: {
    title: "The math behind the mix",
    topics: [
      {
        id: "geometry",
        title: "The geometry of a flower",
        formulas: [
          { text: "r = a cos(kθ)", spoken: "r equals a times the cosine of k theta" },
          { text: "x = r cos(θ)", spoken: "x equals r times the cosine of theta" },
          { text: "y = r sin(θ)", spoken: "y equals r times the sine of theta" },
        ],
        paragraphs: [
          "Polar coordinates describe a point by an angle and a distance from the center, like a radar screen. Let the distance follow a cosine as the angle sweeps around, and the point draws petals. This is a rose curve. The last two formulas turn each point into the x and y a screen needs.",
          "With k = 4, the cosine reaches its full distance eight times in one turn: four times positive and four times negative. A negative distance points the opposite way, and for an even k those points land in the gaps, so there are eight petals. For an odd k they land on petals already drawn, so there are only k.",
          "The mixer layers up to 20 of these curves, bowed in opposite directions to weave a mesh.",
        ],
        table: {
          label: "What each letter means",
          rows: [
            ["θ", "The angle, sweeping once around the circle"],
            ["r", "The distance from the center at that angle"],
            ["a", "The length of a petal"],
            ["k", "How many times the cosine repeats in one turn"],
          ],
        },
      },
      {
        id: "motion",
        title: "How sound becomes motion",
        formulas: [
          {
            text: "frequency = 440 × 2^((note − 69) ÷ 12)",
            spoken: "frequency equals 440 times 2 to the power of: note minus 69, divided by 12",
          },
        ],
        paragraphs: [
          "Sound is a wave of changing air pressure. How often it repeats each second is its frequency, which we hear as pitch. How far it swings is its amplitude, which we hear as loudness.",
          "There are no recordings here: your browser builds every sound. Oscillators make waves at the frequency of each note, starting from 440 for the A above middle C; envelopes shape their volume over time, and filters remove some frequencies, which is how plain noise becomes a hi-hat.",
          "To draw the music, the browser takes the latest 2,048 samples, about a twentieth of a second. A Fast Fourier Transform splits that mixture into its separate frequencies, much as a prism splits light. The code averages three ranges, smooths them, and uses each to move one part of the flower.",
        ],
        table: {
          label: "What moves the flower",
          rows: [
            ["Bass, 20–250 Hz", "Opens the petals and warms the center"],
            ["Midrange, 250–2,000 Hz", "Bends the petals and spreads the layers"],
            ["Treble, 2,000–12,000 Hz", "Lights fine veins inside the petals"],
            ["Overall loudness", "Brightens the lines and their glow"],
            ["Sudden sounds", "Send a ripple from the center to the tips"],
          ],
        },
      },
      {
        id: "mixing",
        title: "The science of mixing",
        formulas: [
          {
            text: "gain A = cos(x × π ÷ 2)",
            spoken: "gain A equals the cosine of x times pi over 2",
          },
          { text: "gain B = sin(x × π ÷ 2)", spoken: "gain B equals the sine of x times pi over 2" },
          {
            text: "cos²(x) + sin²(x) = 1",
            spoken: "cosine squared of x plus sine squared of x equals 1",
          },
        ],
        paragraphs: [
          "The crossfader is a number x from 0 to 1. Turning one deck down in a straight line as the other goes up would leave a dip in the middle, because the power of a sound is its gain squared.",
          "Squared sine and cosine always add up to 1, so the total power stays level. At the center each deck plays at about 71%, and two different tracks sound about as loud together as either does alone.",
          "That holds only when the tracks are unrelated. If both decks played the same recording, their waves would line up and add directly, making the center about 3 decibels louder. Loudness also depends on the listener and on pitch, so equal power is a very good approximation, not a guarantee.",
        ],
      },
      {
        id: "beat",
        title: "Keeping the beat",
        formulas: [
          { text: "seconds per beat = 60 ÷ BPM", spoken: "seconds per beat equals 60 divided by BPM" },
          { text: "60 ÷ 96 = 0.625 seconds", spoken: "60 divided by 96 equals 0.625 seconds" },
        ],
        paragraphs: [
          "Tempo is measured in beats per minute, so dividing 60 seconds by it gives the length of one beat.",
          "Neither deck counts for itself. Both work out their place in the loop from one shared clock inside the audio system, so whichever you start second joins on the beat, and they cannot drift apart. The flower reads the same clock, so its pulse lands with the music.",
        ],
        table: {
          label: "At 96 BPM",
          rows: [
            ["1 beat", "0.625 seconds"],
            ["1 bar, 4 beats", "2.5 seconds"],
            ["1 loop, 8 bars", "20 seconds"],
          ],
        },
      },
    ],
  },
};

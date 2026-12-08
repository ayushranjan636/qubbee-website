import { images, priceLine } from "./shared";
import type { Landing } from "./types";

export const vsAudioPlayers: Landing = {
  kind: "compare",
  slug: "qubbee-vs-toniebox-yoto-audio-players",
  title: "Qubbee vs Toniebox, Yoto and screen-free audio players",
  seoTitle: "Qubbee vs Toniebox and Yoto: Audio Player or Talking Toy? | Qubbee",
  description:
    "Toniebox and Yoto play stories and songs; Qubbee talks back. An honest comparison for parents in India choosing a screen-free toy for ages 3 to 9.",
  eyebrow: "Comparison",
  answer:
    "Screen-free audio players such as Toniebox and Yoto play recorded stories, songs and audiobooks, chosen with figurines or cards. Qubbee is a conversational AI learning toy: as well as telling stories, it answers questions, asks questions back, runs phonics, maths and spelling practice, and teaches shlokas line by line. Audio players are for listening; Qubbee is for listening and talking.",
  highlights: [
    "Both are screen-free and child-friendly.",
    "Audio players play content; Qubbee holds a conversation.",
    "Qubbee includes Indian content such as shlokas, and is sold in India by an Indian company.",
    priceLine,
  ],
  sections: [
    {
      id: "table",
      heading: "Side-by-side comparison",
      blocks: [
        {
          type: "table",
          caption: "Qubbee compared with a typical screen-free audio player",
          head: ["", "Qubbee", "Typical audio player"],
          rows: [
            ["Screen", "None", "None, or a small pixel display on some models"],
            ["How content is chosen", "By voice: “Hey Qubbee, tell me a story”", "Figurines, cards or buttons"],
            ["Stories", "Built-in, plus new stories on any topic, with questions afterwards", "Large libraries of recorded stories"],
            ["Talks back", "Yes, answers and asks questions", "No"],
            ["Learning practice", "Phonics, maths game, spelling, words", "Educational audio content"],
            ["Shlokas", "Nine shlokas, recited, explained and taught", "Depends on available content"],
            ["Extra content to buy", "Not needed for the activities described here", "Usually figurines or cards"],
          ],
        },
        {
          type: "p",
          text: "Features and content of other products vary by model and region; check the manufacturer's current details.",
        },
      ],
    },
    {
      id: "when",
      heading: "Which should you choose?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Choose an audio player** if your child mainly loves listening to long audiobooks and songs.",
            "**Choose Qubbee** if you want your child to talk, answer and practise: stories with discussion, shlokas, phonics, maths and spelling.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is there a Toniebox or Yoto alternative in India?",
      a: "Qubbee is a screen-free toy sold in India by an Indian company. It is conversational rather than a pure audio player: it tells stories and also teaches shlokas, phonics, maths and spelling through conversation.",
    },
    {
      q: "Does Qubbee need cards or figurines?",
      a: "No. Children choose activities by speaking, and parents can start activities from the Qubbee Parents app.",
    },
  ],
  keywords: ["Toniebox alternative India", "Yoto alternative India", "screen-free audio player for kids", "story box for kids India"],
  published: "2026-10-29",
  image: images.story,
};

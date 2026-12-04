import ai_gen_img_1 from "../../assets/ai_gen_img_1.png";
import ai_gen_img_2 from "../../assets/ai_gen_img_2.png";
import ai_gen_img_3 from "../../assets/ai_gen_img_3.png";

// Real options and real outputs from the app itself (see src/Pages/* and
// src/assets/assets.js). Nothing here is invented marketing data.

export const SAMPLE_ARTICLE = {
  topic: "AI with coding",
  title: "AI and Coding: A Symbiotic Partnership Reshaping the Future",
  paragraphs: [
    "Artificial intelligence (AI) and coding, once distinct disciplines, are now deeply intertwined, forging a powerful symbiotic relationship that's revolutionizing industries and accelerating innovation.",
    "At its core, AI is the ability of a machine to mimic intelligent human behavior. This is achieved through algorithms, which are essentially sets of instructions meticulously crafted by programmers – coders.",
  ],
  subhead: "Coding Fuels AI: Building the Foundation",
  bullets: [
    "Data preprocessing: cleaning and shaping raw data before training.",
    "Model development: building models with libraries like TensorFlow and PyTorch.",
  ],
};

// A real run of the title generator: keyword "blog", category Technology.
export const SAMPLE_TITLES = [
  "Decoding Tech: Making Sense of the Digital World",
  "Technology Today: Your Daily Dose of Tech",
  "Tech Talk: Unpacking the Latest Innovations",
];

export const IMAGES = [
  {
    id: "boat",
    prompt: "A boy is on a boat, fishing",
    style: "Anime",
    src: ai_gen_img_1,
    likes: 2,
  },
  {
    id: "bicycle",
    prompt: "A boy riding a bicycle on a road; the bicycle is from the year 2201",
    style: "Anime",
    src: ai_gen_img_2,
    likes: 2,
  },
  {
    id: "car",
    prompt: "A boy riding a car in the sky",
    style: "Realistic",
    src: ai_gen_img_3,
    likes: 1,
  },
];

export const FAQ = [
  {
    q: "What do I get on the free plan?",
    a: "The article writer and the blog title generator, with 10 generations in total. You don’t need a card to sign up.",
  },
  {
    q: "Which tools need Premium?",
    a: "Image generation, background removal, object removal and resume review. Premium also removes the 10-generation limit on writing.",
  },
  {
    q: "Which AI models does Nexora use?",
    a: "Articles, blog titles and resume reviews are written by Google Gemini 2.5 Flash-Lite. Images are generated with Clipdrop. Background and object removal run on Cloudinary.",
  },
  {
    q: "How long can an article be?",
    a: "Choose Short (500–800 words), Medium (800–1,200) or Long (1,200+) before you generate.",
  },
  {
    q: "What file can I upload for a resume review?",
    a: "A PDF of up to 5 MB. You get back notes on its strengths, its weaknesses and what to improve.",
  },
  {
    q: "Who can see what I make?",
    a: "Only you, in your dashboard. An image appears in Community only if you turn on “Make this image public” when you generate it.",
  },
  {
    q: "How do I upgrade or cancel?",
    a: "Choose a plan in the pricing section, or manage your plan from your account profile inside the app. Billing is handled by Clerk.",
  },
];

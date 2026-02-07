
import { QuizQuestion, Memory } from './types';

export const STICKERS = {
  PLEADING: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJqZXJidWxtd295YjRreGsyOHF3Ynk0bTFzdm8zd3M1N2x0eWZreSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif",
  ANGRY: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExcHRidmdndTVidG5uZXF1eXZiM3JqenV1cXlyM3JqenV1cXlyM3JqeiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/l41lTfuxV3GkHInU4/giphy.gif",
  CRYING: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3h1dXlrdXp4dTN0dm90NXJ3eWp5cnp4dTN0dm90NXJ3eWp5cnomZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PXM/OPU6wGQX8dVZu/giphy.gif",
  HAPPY: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExNDQxdWp5dnZueXZueXZueXZueXZueXZueXZueXZueXZueXZueXZueSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/26FLdmIp6wJr91JAI/giphy.gif",
  LOVE_BEARS: "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExYTVueXhxeHhxeHhxeHhxeHhxeHhxeHhxeHhxeHhxeHhxeHhxeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/MDJ9fS9RIKVUrqMeTG/giphy.gif",
  CAT_MIC: "https://media.tenor.com/Z4-9pX6X_IAAAAAM/cat-standing.gif",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Who is the absolute 'Boss' in this relationship? 👑",
    options: ["Obviously You", "Me", "My Mom"],
    correctAnswer: "Obviously You",
    successMessage: "Correct! You're so smart! ❤️",
    failureMessage: "Ooho, please try again! 🙄"
  },
  {
    id: 2,
    question: "What fights a lot in this relationship? 🤝",
    options: ["Always You", "No One", "Me"],
    correctAnswer: "No One",
    successMessage: "Correct! You're so smart! ❤️",
    failureMessage: "Ooho, please try again! 🙄"
  },
  {
    id: 3,
    question: "Where do I plan to spend the rest of my life? 🥰",
    options: ["Paris", "In Your Heart", "On Mars"],
    correctAnswer: "In Your Heart",
    successMessage: "Yay! You passed the test! You really love me! 💖",
    failureMessage: "Think again... really? 🧐"
  }
];

export const MEMORIES: Memory[] = [
  { id: 1, imageUrl: "https://picsum.photos/400/500?random=1", caption: "Sweet Hello", rotate: "-rotate-3" },
  { id: 2, imageUrl: "https://picsum.photos/400/500?random=2", caption: "True Smile", rotate: "rotate-2" },
  { id: 3, imageUrl: "https://picsum.photos/400/500?random=3", caption: "Perfect Day", rotate: "-rotate-1" },
  { id: 4, imageUrl: "https://picsum.photos/400/500?random=4", caption: "Only Us", rotate: "rotate-3" },
  { id: 5, imageUrl: "https://picsum.photos/400/500?random=5", caption: "My Home", rotate: "-rotate-2" },
  { id: 6, imageUrl: "https://picsum.photos/400/500?random=6", caption: "Forever Us", rotate: "rotate-1" },
];

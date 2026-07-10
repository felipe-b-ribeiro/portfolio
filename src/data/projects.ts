import type { Dictionary } from "@/types/dictionary";
import type { project } from "@/types/project";
import { Hackathon1, Hackathon2 } from "../assets/projects/Hackathon";
import {
  MealFinder1,
  MealFinder2,
  MealFinder3,
} from "../assets/projects/MealFinder";
import {
  NextMovie1,
  NextMovie2,
  NextMovie3,
} from "../assets/projects/NextMovie";
import { Reddit1, Reddit2 } from "../assets/projects/Reddit";
import {
  Scritus1,
  Scritus2,
  Scritus3,
  Scritus4,
  Scritus5,
  Scritus6,
  Scritus7,
  Scritus8,
  Scritus9,
  Scritus10,
  Scritus11,
  Scritus12,
  Scritus13,
  Scritus14,
  Scritus15,
  Scritus16,
  Scritus17,
  Scritus18,
} from "../assets/projects/Scritus";


export const getProjects = (dict: Dictionary): project[] => ([
  {
    title: dict.projects["1"].title,
    images: [
      Scritus1,
      Scritus2,
      Scritus3,
      Scritus4,
      Scritus5,
      Scritus6,
      Scritus7,
      Scritus8,
      Scritus9,
      Scritus10,
      Scritus11,
      Scritus12,
      Scritus13,
      Scritus14,
      Scritus15,
      Scritus16,
      Scritus17,
      Scritus18,
    ],
    bulletPoints: dict.projects["1"].bulletPoints,
    github: "https://github.com/felipe-b-ribeiro/Scritus",
  },
  {
    title: dict.projects["2"].title,
    images: [NextMovie1, NextMovie2, NextMovie3],
    bulletPoints: dict.projects["2"].bulletPoints,
    github: "https://github.com/felipe-b-ribeiro/Next-Movie",
    deploy: "https://next-movie-felipe.vercel.app/",
  },
  {
    title: dict.projects["3"].title,
    images: [MealFinder1, MealFinder2, MealFinder3],
    bulletPoints: dict.projects["3"].bulletPoints,
    github: "https://github.com/felipe-b-ribeiro/Meal-Finder",
    deploy: "https://meal-finder-felipe.vercel.app/",
  },
  {
    title: dict.projects["4"].title,
    images: [Hackathon1, Hackathon2],
    bulletPoints: dict.projects["4"].bulletPoints,
    github: "https://github.com/felipe-b-ribeiro/SolucaoHackathon",
  },
  {
    title: dict.projects["5"].title,
    images: [Reddit1, Reddit2],
    bulletPoints: dict.projects["5"].bulletPoints,
    github: "https://github.com/felipe-b-ribeiro/RedditClone",
    deploy: "https://reddit-clone-vercel-felipe.vercel.app/",
  },
]);

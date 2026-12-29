export interface Achievement {
  id: string;
  icon: string;
  title: string;
  category: string;
  date?: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    id: "nasa-space-apps",
    icon: "rocket",
    title: "Participant, NASA Space Apps Challenge 2026 (Virudhunagar local event)",
    category: "Global Hackathon",
    date: "2026",
    description:
      "Built and demoed CELESTIAL X in a 3-person team during the Virudhunagar local event.",
  },
  {
    id: "ai-for-bharat",
    icon: "trophy",
    title: "Participant, AI For Bharat Hackathon 2026",
    category: "National Hackathon",
    date: "2026",
    description:
      "Selected to showcase Kisan-Sahayak for low-connectivity rural agricultural communities.",
  },
  {
    id: "college-expo",
    icon: "award",
    title: "College Project Expo Recognition",
    category: "Exhibition",
    date: "2026",
    description:
      "Showcased the Weather ETL Dashboard (Live City Pulse) at the institutional engineering project expo.",
  },
  {
    id: "leetcode-milestone",
    icon: "code",
    title: "LeetCode Problem Solving — 130+ Solved (88% Acceptance)",
    category: "Algorithms & SQL",
    date: "2026",
    description:
      "Consistent algorithmic and relational SQL practice in Python and MySQL (leetcode.com/u/kIIyfJWHR2).",
  },
];

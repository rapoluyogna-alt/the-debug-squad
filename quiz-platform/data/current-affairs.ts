export interface CurrentAffairsQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  category: string
  date: string
  source?: string
}

export const currentAffairsCategories = [
  "Politics & Government",
  "International Relations",
  "Economy & Business",
  "Science & Technology",
  "Sports",
  "Environment",
  "Awards & Recognition",
  "Defense & Security",
  "Social Issues",
  "Education & Culture",
]

export const currentAffairsQuestions: CurrentAffairsQuestion[] = [
  // Politics & Government
  {
    id: "ca-pol-1",
    question: "Who is the current Chief Justice of India as of 2024?",
    options: ["Justice D.Y. Chandrachud", "Justice U.U. Lalit", "Justice N.V. Ramana", "Justice S.A. Bobde"],
    correctAnswer: 0,
    explanation: "Justice D.Y. Chandrachud is serving as the 50th Chief Justice of India since November 2022.",
    difficulty: "medium",
    category: "Politics & Government",
    date: "2024-01-15",
    source: "Supreme Court of India",
  },
  {
    id: "ca-pol-2",
    question: "Which state recently became the first to implement the Uniform Civil Code in India?",
    options: ["Uttarakhand", "Himachal Pradesh", "Goa", "Gujarat"],
    correctAnswer: 0,
    explanation: "Uttarakhand became the first state after independence to implement the Uniform Civil Code in 2024.",
    difficulty: "hard",
    category: "Politics & Government",
    date: "2024-02-01",
    source: "Government of Uttarakhand",
  },

  // International Relations
  {
    id: "ca-int-1",
    question: "Which country hosted the G20 Summit in 2023?",
    options: ["Indonesia", "India", "Italy", "Saudi Arabia"],
    correctAnswer: 1,
    explanation: "India hosted the G20 Summit in New Delhi in September 2023 under the theme 'Vasudhaiva Kutumbakam'.",
    difficulty: "easy",
    category: "International Relations",
    date: "2023-09-10",
    source: "G20 India",
  },
  {
    id: "ca-int-2",
    question: "Which organization did India join as a permanent member in 2023?",
    options: ["Shanghai Cooperation Organisation", "BRICS", "Quad", "None of the above"],
    correctAnswer: 3,
    explanation:
      "India has been working towards permanent membership in the UN Security Council but hasn't achieved it yet as of 2024.",
    difficulty: "hard",
    category: "International Relations",
    date: "2024-01-20",
    source: "Ministry of External Affairs",
  },

  // Economy & Business
  {
    id: "ca-eco-1",
    question: "What is India's GDP growth rate projected for FY 2024-25?",
    options: ["6.5%", "7.2%", "8.1%", "5.8%"],
    correctAnswer: 1,
    explanation: "India's GDP growth is projected at around 7.2% for FY 2024-25 according to various economic surveys.",
    difficulty: "medium",
    category: "Economy & Business",
    date: "2024-02-15",
    source: "Economic Survey 2024",
  },
  {
    id: "ca-eco-2",
    question: "Which Indian company became the first to cross ₹20 lakh crore market capitalization?",
    options: ["Reliance Industries", "TCS", "HDFC Bank", "Infosys"],
    correctAnswer: 0,
    explanation: "Reliance Industries became the first Indian company to cross ₹20 lakh crore market cap in 2024.",
    difficulty: "medium",
    category: "Economy & Business",
    date: "2024-01-30",
    source: "BSE/NSE",
  },

  // Science & Technology
  {
    id: "ca-sci-1",
    question: "What is the name of India's first solar mission launched in 2023?",
    options: ["Surya-1", "Aditya-L1", "Solar Probe", "Helios-1"],
    correctAnswer: 1,
    explanation: "Aditya-L1 is India's first solar mission launched by ISRO in September 2023 to study the Sun.",
    difficulty: "easy",
    category: "Science & Technology",
    date: "2023-09-02",
    source: "ISRO",
  },
  {
    id: "ca-sci-2",
    question: "Which AI model was launched by Google in 2024 to compete with ChatGPT?",
    options: ["Bard", "Gemini", "LaMDA", "PaLM"],
    correctAnswer: 1,
    explanation: "Google launched Gemini in 2024 as its most advanced AI model to compete with OpenAI's ChatGPT.",
    difficulty: "medium",
    category: "Science & Technology",
    date: "2024-02-08",
    source: "Google AI",
  },

  // Sports
  {
    id: "ca-spo-1",
    question: "Who won the 2024 Australian Open men's singles title?",
    options: ["Novak Djokovic", "Rafael Nadal", "Jannik Sinner", "Carlos Alcaraz"],
    correctAnswer: 2,
    explanation:
      "Jannik Sinner won the 2024 Australian Open men's singles title, defeating Daniil Medvedev in the final.",
    difficulty: "medium",
    category: "Sports",
    date: "2024-01-28",
    source: "Australian Open",
  },
  {
    id: "ca-spo-2",
    question: "Which country topped the medal tally at the 2024 Paris Olympics?",
    options: ["United States", "China", "France", "Great Britain"],
    correctAnswer: 0,
    explanation:
      "The United States topped the medal tally at the 2024 Paris Olympics with the highest number of total medals.",
    difficulty: "easy",
    category: "Sports",
    date: "2024-08-11",
    source: "Paris 2024 Olympics",
  },

  // Environment
  {
    id: "ca-env-1",
    question: "Which Indian city was ranked as the most polluted city in the world in 2024?",
    options: ["Delhi", "Mumbai", "Kolkata", "Begusarai"],
    correctAnswer: 3,
    explanation:
      "Begusarai in Bihar was ranked as the most polluted city globally in 2024 according to air quality reports.",
    difficulty: "hard",
    category: "Environment",
    date: "2024-03-15",
    source: "WHO Air Quality Report",
  },
  {
    id: "ca-env-2",
    question: "What is the target year for India to achieve net-zero carbon emissions?",
    options: ["2050", "2060", "2070", "2080"],
    correctAnswer: 2,
    explanation: "India has committed to achieving net-zero carbon emissions by 2070 as announced at COP26.",
    difficulty: "easy",
    category: "Environment",
    date: "2024-01-10",
    source: "Ministry of Environment",
  },

  // Awards & Recognition
  {
    id: "ca-awd-1",
    question: "Who won the Nobel Prize in Literature in 2023?",
    options: ["Jon Fosse", "Annie Ernaux", "Abdulrazak Gurnah", "Louise Glück"],
    correctAnswer: 0,
    explanation: "Jon Fosse from Norway won the Nobel Prize in Literature in 2023 for his innovative plays and prose.",
    difficulty: "medium",
    category: "Awards & Recognition",
    date: "2023-10-05",
    source: "Nobel Committee",
  },
  {
    id: "ca-awd-2",
    question: "Which Indian film won the Palme d'Or at Cannes Film Festival 2024?",
    options: ["RRR", "The Elephant Whisperers", "All We Imagine as Light", "Laapataa Ladies"],
    correctAnswer: 2,
    explanation:
      "Payal Kapadia's 'All We Imagine as Light' won the Grand Prix at Cannes 2024, the highest honor for an Indian film.",
    difficulty: "hard",
    category: "Awards & Recognition",
    date: "2024-05-25",
    source: "Cannes Film Festival",
  },

  // Defense & Security
  {
    id: "ca-def-1",
    question: "What is the name of India's indigenous aircraft carrier commissioned in 2022?",
    options: ["INS Vikrant", "INS Vikramaditya", "INS Viraat", "INS Vishal"],
    correctAnswer: 0,
    explanation: "INS Vikrant is India's first indigenous aircraft carrier commissioned in September 2022.",
    difficulty: "easy",
    category: "Defense & Security",
    date: "2022-09-02",
    source: "Indian Navy",
  },
  {
    id: "ca-def-2",
    question: "Which missile system did India successfully test in 2024 with a range of over 5000 km?",
    options: ["Agni-V", "Agni-VI", "Prithvi-III", "BrahMos-II"],
    correctAnswer: 0,
    explanation:
      "India successfully tested the Agni-V intercontinental ballistic missile with a range of over 5000 km in 2024.",
    difficulty: "medium",
    category: "Defense & Security",
    date: "2024-03-11",
    source: "DRDO",
  },
]

export function getCurrentAffairsByCategory(category: string, count = 5): CurrentAffairsQuestion[] {
  const filtered = currentAffairsQuestions.filter((q) => q.category === category)
  return filtered.slice(0, count)
}

export function getCurrentAffairsByDifficulty(
  difficulty: "easy" | "medium" | "hard",
  count = 10,
): CurrentAffairsQuestion[] {
  const filtered = currentAffairsQuestions.filter((q) => q.difficulty === difficulty)
  return filtered.slice(0, count)
}

export function getRandomCurrentAffairs(count = 10): CurrentAffairsQuestion[] {
  const shuffled = [...currentAffairsQuestions].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export function getCurrentAffairsByDateRange(startDate: string, endDate: string): CurrentAffairsQuestion[] {
  return currentAffairsQuestions.filter((q) => {
    const questionDate = new Date(q.date)
    const start = new Date(startDate)
    const end = new Date(endDate)
    return questionDate >= start && questionDate <= end
  })
}

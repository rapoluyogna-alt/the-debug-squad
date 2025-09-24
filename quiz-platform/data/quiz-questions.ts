export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  subject: string
  topic: string
}

export const quizQuestions: Question[] = [
  // General Knowledge - Current Affairs
  {
    id: "gk-ca-1",
    question: "Who is the current Secretary-General of the United Nations?",
    options: ["Ban Ki-moon", "António Guterres", "Kofi Annan", "Boutros Boutros-Ghali"],
    correctAnswer: 1,
    explanation:
      "António Guterres has been serving as the Secretary-General of the United Nations since January 1, 2017.",
    difficulty: "easy",
    subject: "gk",
    topic: "Current Affairs",
  },
  {
    id: "gk-ca-2",
    question: "Which country hosted the 2024 Summer Olympics?",
    options: ["Japan", "France", "United States", "Australia"],
    correctAnswer: 1,
    explanation: "France hosted the 2024 Summer Olympics in Paris from July 26 to August 11, 2024.",
    difficulty: "easy",
    subject: "gk",
    topic: "Current Affairs",
  },
  {
    id: "gk-ca-3",
    question: "What is the name of the Indian space mission that successfully landed on the Moon's south pole?",
    options: ["Chandrayaan-2", "Chandrayaan-3", "Mangalyaan", "Aditya-L1"],
    correctAnswer: 1,
    explanation:
      "Chandrayaan-3 successfully landed on the Moon's south pole in August 2023, making India the fourth country to achieve a lunar landing.",
    difficulty: "medium",
    subject: "gk",
    topic: "Current Affairs",
  },

  // General Science
  {
    id: "science-1",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    explanation: 'The chemical symbol for gold is Au, derived from the Latin word "aurum" meaning gold.',
    difficulty: "easy",
    subject: "science",
    topic: "Scientific Method",
  },
  {
    id: "science-2",
    question: "Which gas makes up approximately 78% of Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
    correctAnswer: 2,
    explanation: "Nitrogen makes up about 78% of Earth's atmosphere, while oxygen comprises about 21%.",
    difficulty: "easy",
    subject: "science",
    topic: "Environment",
  },

  // Mathematics
  {
    id: "math-1",
    question: "What is the value of π (pi) to two decimal places?",
    options: ["3.14", "3.15", "3.16", "3.13"],
    correctAnswer: 0,
    explanation: "π (pi) is approximately 3.14159, which rounds to 3.14 when expressed to two decimal places.",
    difficulty: "easy",
    subject: "math",
    topic: "Arithmetic",
  },
  {
    id: "math-2",
    question: "If a triangle has angles of 60°, 60°, and 60°, what type of triangle is it?",
    options: ["Right triangle", "Isosceles triangle", "Equilateral triangle", "Scalene triangle"],
    correctAnswer: 2,
    explanation:
      "A triangle with all three angles equal to 60° is an equilateral triangle, where all sides are also equal.",
    difficulty: "medium",
    subject: "math",
    topic: "Geometry",
  },

  // Physics
  {
    id: "physics-1",
    question: "What is the speed of light in vacuum?",
    options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁷ m/s", "3 × 10⁹ m/s"],
    correctAnswer: 0,
    explanation: "The speed of light in vacuum is approximately 3 × 10⁸ meters per second (299,792,458 m/s).",
    difficulty: "medium",
    subject: "physics",
    topic: "Modern Physics",
  },

  // Chemistry
  {
    id: "chemistry-1",
    question: "What is the atomic number of carbon?",
    options: ["4", "6", "8", "12"],
    correctAnswer: 1,
    explanation: "Carbon has an atomic number of 6, meaning it has 6 protons in its nucleus.",
    difficulty: "easy",
    subject: "chemistry",
    topic: "Inorganic Chemistry",
  },

  // Biology
  {
    id: "biology-1",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Endoplasmic Reticulum"],
    correctAnswer: 2,
    explanation:
      "Mitochondria are called the powerhouse of the cell because they produce ATP, the energy currency of the cell.",
    difficulty: "easy",
    subject: "biology",
    topic: "Cell Biology",
  },
]

export function getQuestionsBySubjectAndTopic(
  subject: string,
  topic: string,
  difficulty: "easy" | "medium" | "hard",
  count = 10,
): Question[] {
  const filtered = quizQuestions.filter(
    (q) => q.subject === subject && q.topic === topic && q.difficulty === difficulty,
  )

  // If we don't have enough questions of the exact difficulty, mix in other difficulties
  if (filtered.length < count) {
    const allTopicQuestions = quizQuestions.filter((q) => q.subject === subject && q.topic === topic)
    return allTopicQuestions.slice(0, count)
  }

  return filtered.slice(0, count)
}

// Current Affairs Questions
export const currentAffairsQuestions: Question[] = [
  {
    id: "ca-1",
    question: "Which country became the first to land a spacecraft on the far side of the Moon?",
    options: ["United States", "Russia", "China", "India"],
    correctAnswer: 2,
    explanation: "China's Chang'e 4 mission successfully landed on the far side of the Moon in January 2019.",
    difficulty: "medium",
    subject: "current-affairs",
    topic: "Space & Technology",
  },
  {
    id: "ca-2",
    question: "What is the name of the AI chatbot developed by OpenAI that gained widespread attention in 2022?",
    options: ["GPT-3", "ChatGPT", "DALL-E", "Codex"],
    correctAnswer: 1,
    explanation:
      "ChatGPT, launched by OpenAI in November 2022, became widely popular for its conversational AI capabilities.",
    difficulty: "easy",
    subject: "current-affairs",
    topic: "Technology",
  },
  {
    id: "ca-3",
    question: "Which renewable energy source saw the largest growth globally in 2023?",
    options: ["Wind Energy", "Solar Energy", "Hydroelectric", "Geothermal"],
    correctAnswer: 1,
    explanation: "Solar energy experienced the largest growth in renewable energy capacity additions globally in 2023.",
    difficulty: "medium",
    subject: "current-affairs",
    topic: "Environment",
  },
]

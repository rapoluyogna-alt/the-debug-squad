"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Atom,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  Trophy,
  LogOut,
  Bell,
  TrendingUp,
  User,
  BarChart3,
} from "lucide-react"
import { SubjectSelection } from "@/components/quiz/subject-selection"
import { QuizEngine } from "@/components/quiz/quiz-engine"
import { QuizResults } from "@/components/analytics/quiz-results"
import { PerformanceDashboard } from "@/components/analytics/performance-dashboard"
import { CurrentAffairsHub } from "@/components/current-affairs/current-affairs-hub"
import { NotificationCenter } from "@/components/notifications/notification-center"
import { getQuestionsBySubjectAndTopic } from "@/data/quiz-questions"

interface HomePageProps {
  user: { name: string; phone: string }
  onLogout: () => void
}

const subjects = [
  {
    id: "gk",
    name: "General Knowledge",
    description: "Current affairs, history, geography, and general awareness",
    icon: BookOpen,
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    topics: ["Current Affairs", "History", "Geography", "Politics", "Sports", "Awards"],
  },
  {
    id: "science",
    name: "General Science",
    description: "Basic concepts across physics, chemistry, and biology",
    icon: Atom,
    color: "bg-green-500/10 text-green-400 border-green-500/20",
    topics: ["Scientific Method", "Inventions", "Discoveries", "Environment", "Space", "Technology"],
  },
  {
    id: "math",
    name: "Mathematical Applications",
    description: "Practical mathematics for competitive exams",
    icon: Calculator,
    color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    topics: ["Arithmetic", "Algebra", "Geometry", "Statistics", "Probability", "Data Interpretation"],
  },
  {
    id: "physics",
    name: "Physics",
    description: "Mechanics, thermodynamics, optics, and modern physics",
    icon: Zap,
    color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    topics: ["Mechanics", "Thermodynamics", "Optics", "Electricity", "Magnetism", "Modern Physics"],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    description: "Organic, inorganic, and physical chemistry concepts",
    icon: FlaskConical,
    color: "bg-red-500/10 text-red-400 border-red-500/20",
    topics: [
      "Organic Chemistry",
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Biochemistry",
      "Environmental Chemistry",
      "Analytical Chemistry",
    ],
  },
  {
    id: "biology",
    name: "Biology",
    description: "Life sciences, human anatomy, and environmental biology",
    icon: Dna,
    color: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    topics: ["Cell Biology", "Genetics", "Human Anatomy", "Plant Biology", "Ecology", "Evolution"],
  },
]

// Mock performance data
const mockPerformanceData = {
  totalQuizzes: 15,
  averageScore: 78,
  totalTimeSpent: 1200, // seconds
  strongestSubject: "Mathematics",
  weakestSubject: "Physics",
  currentStreak: 5,
  bestScore: 95,
  recentQuizzes: [
    {
      id: "1",
      subject: "General Knowledge",
      topic: "Current Affairs",
      score: 85,
      date: "2 hours ago",
      difficulty: "medium",
    },
    {
      id: "2",
      subject: "Mathematics",
      topic: "Algebra",
      score: 92,
      date: "1 day ago",
      difficulty: "hard",
    },
    {
      id: "3",
      subject: "Physics",
      topic: "Mechanics",
      score: 67,
      date: "2 days ago",
      difficulty: "medium",
    },
  ],
  subjectPerformance: [
    { subject: "Mathematics", averageScore: 88, quizzesTaken: 4, timeSpent: 320 },
    { subject: "General Knowledge", averageScore: 82, quizzesTaken: 3, timeSpent: 240 },
    { subject: "Chemistry", averageScore: 75, quizzesTaken: 3, timeSpent: 280 },
    { subject: "Biology", averageScore: 71, quizzesTaken: 2, timeSpent: 180 },
    { subject: "Physics", averageScore: 68, quizzesTaken: 3, timeSpent: 180 },
  ],
}

type ViewState =
  | "home"
  | "subject-selection"
  | "quiz"
  | "current-affairs-hub"
  | "current-affairs-quiz"
  | "results"
  | "analytics"
  | "notifications"

export function HomePage({ user, onLogout }: HomePageProps) {
  const [currentView, setCurrentView] = useState<ViewState>("home")
  const [selectedSubject, setSelectedSubject] = useState<(typeof subjects)[0] | null>(null)
  const [quizConfig, setQuizConfig] = useState<{
    subject: string
    subTopic: string
    difficulty: "easy" | "medium" | "hard"
  } | null>(null)
  const [quizResults, setQuizResults] = useState<any>(null)
  const [currentQuestions, setCurrentQuestions] = useState<any[]>([])
  const [currentAffairsCategory, setCurrentAffairsCategory] = useState<string>("")

  const handleSubjectSelect = (subjectId: string) => {
    const subject = subjects.find((s) => s.id === subjectId)
    if (subject) {
      setSelectedSubject(subject)
      setCurrentView("subject-selection")
    }
  }

  const handleStartQuiz = (subTopic: string, difficulty: "easy" | "medium" | "hard") => {
    if (selectedSubject) {
      const questions = getQuestionsBySubjectAndTopic(selectedSubject.id, subTopic, difficulty, 10)
      setCurrentQuestions(questions)
      setQuizConfig({
        subject: selectedSubject.id,
        subTopic,
        difficulty,
      })
      setCurrentView("quiz")
    }
  }

  const handleCurrentAffairsHub = () => {
    setCurrentView("current-affairs-hub")
  }

  const handleCurrentAffairsQuiz = (questions: any[], category: string) => {
    setCurrentQuestions(questions)
    setCurrentAffairsCategory(category)
    setCurrentView("current-affairs-quiz")
  }

  const handleQuizComplete = (results: any) => {
    setQuizResults(results)
    setCurrentView("results")
  }

  const handleRetakeQuiz = () => {
    if (quizConfig && selectedSubject) {
      const questions = getQuestionsBySubjectAndTopic(
        quizConfig.subject,
        quizConfig.subTopic,
        quizConfig.difficulty,
        10,
      )
      setCurrentQuestions(questions)
      setCurrentView("quiz")
    } else if (currentView === "results" && currentAffairsCategory) {
      // Retake current affairs quiz
      setCurrentView("current-affairs-quiz")
    }
  }

  const handleBackToHome = () => {
    setCurrentView("home")
    setSelectedSubject(null)
    setQuizConfig(null)
    setQuizResults(null)
    setCurrentQuestions([])
    setCurrentAffairsCategory("")
  }

  const handleViewAnalytics = () => {
    setCurrentView("analytics")
  }

  const handleViewNotifications = () => {
    setCurrentView("notifications")
  }

  // Render notifications center
  if (currentView === "notifications") {
    return <NotificationCenter onBack={handleBackToHome} />
  }

  // Render analytics dashboard
  if (currentView === "analytics") {
    return (
      <div className="min-h-screen">
        <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={handleBackToHome}>
                  ← Back to Home
                </Button>
                <div>
                  <h1 className="text-2xl font-bold">Performance Analytics</h1>
                  <p className="text-muted-foreground">Track your learning progress and achievements</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.phone}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <PerformanceDashboard user={user} data={mockPerformanceData} />
        </main>
      </div>
    )
  }

  // Render current affairs hub
  if (currentView === "current-affairs-hub") {
    return <CurrentAffairsHub onStartQuiz={handleCurrentAffairsQuiz} onBack={handleBackToHome} />
  }

  // Render quiz results
  if (currentView === "results" && quizResults) {
    return (
      <QuizResults
        results={quizResults}
        questions={currentQuestions}
        onRetakeQuiz={handleRetakeQuiz}
        onBackToHome={handleBackToHome}
      />
    )
  }

  // Render current affairs quiz
  if (currentView === "current-affairs-quiz") {
    return (
      <QuizEngine
        subject="Current Affairs"
        subTopic={currentAffairsCategory}
        difficulty="medium"
        questions={currentQuestions}
        onComplete={handleQuizComplete}
        onBack={() => setCurrentView("current-affairs-hub")}
      />
    )
  }

  // Render quiz engine
  if (currentView === "quiz" && quizConfig && selectedSubject) {
    return (
      <QuizEngine
        subject={selectedSubject.name}
        subTopic={quizConfig.subTopic}
        difficulty={quizConfig.difficulty}
        questions={currentQuestions}
        onComplete={handleQuizComplete}
        onBack={() => setCurrentView("subject-selection")}
      />
    )
  }

  // Render subject selection
  if (currentView === "subject-selection" && selectedSubject) {
    return <SubjectSelection subject={selectedSubject} onStartQuiz={handleStartQuiz} onBack={handleBackToHome} />
  }

  // Render home page
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-balance">Competitive Prep Quiz Arena</h1>
              <p className="text-muted-foreground text-pretty">Sharpen your skills, one question at a time!</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={handleViewAnalytics}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
              <Button variant="ghost" size="sm" onClick={handleViewNotifications} className="relative">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full flex items-center justify-center">
                  <span className="text-xs text-destructive-foreground font-bold">2</span>
                </div>
              </Button>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.phone}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockPerformanceData.totalQuizzes}</p>
                  <p className="text-sm text-muted-foreground">Quizzes Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-success/10">
                  <TrendingUp className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockPerformanceData.averageScore}%</p>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-warning/10">
                  <User className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold">Advanced</p>
                  <p className="text-sm text-muted-foreground">Current Level</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subjects Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-6">Choose Your Subject</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => {
              const Icon = subject.icon
              return (
                <Card
                  key={subject.id}
                  className="border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer group"
                  onClick={() => handleSubjectSelect(subject.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${subject.color} border`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{subject.name}</CardTitle>
                        <CardDescription className="text-sm">{subject.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {subject.topics.slice(0, 4).map((topic) => (
                        <Badge key={topic} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                      {subject.topics.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{subject.topics.length - 4} more
                        </Badge>
                      )}
                    </div>
                    <Button
                      className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                      variant="outline"
                    >
                      Start Quiz
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Current Affairs Section */}
        <Card
          className="border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer group"
          onClick={handleCurrentAffairsHub}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Current Affairs Hub
            </CardTitle>
            <CardDescription>Comprehensive current affairs with category-wise quizzes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Daily • Weekly • Category-wise Quizzes</p>
                <p className="text-sm text-muted-foreground">Politics, Economy, Sports, Science & more</p>
              </div>
              <Button
                className="group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                variant="outline"
              >
                Explore Hub
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

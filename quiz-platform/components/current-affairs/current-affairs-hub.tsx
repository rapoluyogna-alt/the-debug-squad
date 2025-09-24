"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Globe,
  DollarSign,
  Atom,
  Trophy,
  Leaf,
  Award,
  Shield,
  Users,
  GraduationCap,
  ArrowLeft,
  Play,
  Calendar,
  Filter,
} from "lucide-react"
import { currentAffairsCategories, getCurrentAffairsByCategory, getRandomCurrentAffairs } from "@/data/current-affairs"

interface CurrentAffairsHubProps {
  onStartQuiz: (questions: any[], category: string) => void
  onBack: () => void
}

const categoryIcons = {
  "Politics & Government": Users,
  "International Relations": Globe,
  "Economy & Business": DollarSign,
  "Science & Technology": Atom,
  Sports: Trophy,
  Environment: Leaf,
  "Awards & Recognition": Award,
  "Defense & Security": Shield,
  "Social Issues": Users,
  "Education & Culture": GraduationCap,
}

const categoryColors = {
  "Politics & Government": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "International Relations": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "Economy & Business": "bg-green-500/10 text-green-400 border-green-500/20",
  "Science & Technology": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Sports: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Environment: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Awards & Recognition": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Defense & Security": "bg-red-500/10 text-red-400 border-red-500/20",
  "Social Issues": "bg-pink-500/10 text-pink-400 border-pink-500/20",
  "Education & Culture": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
}

export function CurrentAffairsHub({ onStartQuiz, onBack }: CurrentAffairsHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleCategoryQuiz = (category: string) => {
    const questions = getCurrentAffairsByCategory(category, 10)
    onStartQuiz(questions, category)
  }

  const handleDailyQuiz = () => {
    const questions = getRandomCurrentAffairs(10)
    onStartQuiz(questions, "Daily Current Affairs")
  }

  const handleWeeklyQuiz = () => {
    const questions = getRandomCurrentAffairs(15)
    onStartQuiz(questions, "Weekly Current Affairs")
  }

  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Current Affairs Hub</h1>
              <p className="text-muted-foreground">Stay updated with the latest happenings</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Quick Quiz Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer group">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Daily Quiz</CardTitle>
                    <CardDescription>10 questions from recent events</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleDailyQuiz}
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                  variant="outline"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Daily Quiz
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer group">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-success/10 border border-success/20">
                    <TrendingUp className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Weekly Challenge</CardTitle>
                    <CardDescription>15 questions from this week</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleWeeklyQuiz}
                  className="w-full group-hover:bg-success group-hover:text-success-foreground bg-transparent"
                  variant="outline"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Take Challenge
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-warning/10 border border-warning/20">
                    <Filter className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Custom Quiz</CardTitle>
                    <CardDescription>Choose your preferred topics</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline" disabled>
                  Coming Soon
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Category-wise Quizzes */}
          <div>
            <h2 className="text-xl font-semibold mb-6">Browse by Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentAffairsCategories.map((category) => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons]
                const colorClass = categoryColors[category as keyof typeof categoryColors]
                const questionsCount = getCurrentAffairsByCategory(category).length

                return (
                  <Card
                    key={category}
                    className="border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer group"
                    onClick={() => handleCategoryQuiz(category)}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${colorClass} border`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg text-balance">{category}</CardTitle>
                          <CardDescription>{questionsCount} questions available</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="secondary" className="text-xs">
                          Updated Daily
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {questionsCount} Q's
                        </Badge>
                      </div>
                      <Button
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                        variant="outline"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Quiz
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Recent Updates */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Recent Updates
              </CardTitle>
              <CardDescription>Latest current affairs questions added to the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/20">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Users className="h-4 w-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium">Politics & Government</p>
                      <p className="text-sm text-muted-foreground">5 new questions added</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Today
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/20">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-cyan-500/10">
                      <Atom className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div>
                      <p className="font-medium">Science & Technology</p>
                      <p className="text-sm text-muted-foreground">3 new questions added</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Yesterday
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/20">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-orange-500/10">
                      <Trophy className="h-4 w-4 text-orange-400" />
                    </div>
                    <div>
                      <p className="font-medium">Sports</p>
                      <p className="text-sm text-muted-foreground">4 new questions added</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    2 days ago
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

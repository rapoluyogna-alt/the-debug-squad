"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, TrendingUp, Clock, Target, BookOpen, Calendar, Award, BarChart3 } from "lucide-react"

interface PerformanceData {
  totalQuizzes: number
  averageScore: number
  totalTimeSpent: number
  strongestSubject: string
  weakestSubject: string
  currentStreak: number
  bestScore: number
  recentQuizzes: {
    id: string
    subject: string
    topic: string
    score: number
    date: string
    difficulty: string
  }[]
  subjectPerformance: {
    subject: string
    averageScore: number
    quizzesTaken: number
    timeSpent: number
  }[]
}

interface PerformanceDashboardProps {
  user: { name: string; phone: string }
  data: PerformanceData
}

export function PerformanceDashboard({ user, data }: PerformanceDashboardProps) {
  const getPerformanceLevel = (score: number) => {
    if (score >= 90) return { level: "Expert", color: "text-yellow-400" }
    if (score >= 75) return { level: "Advanced", color: "text-blue-400" }
    if (score >= 60) return { level: "Intermediate", color: "text-green-400" }
    return { level: "Beginner", color: "text-gray-400" }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "hard":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20"
    }
  }

  const performanceLevel = getPerformanceLevel(data.averageScore)

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{data.totalQuizzes}</p>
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
                <p className="text-2xl font-bold">{data.averageScore}%</p>
                <p className="text-sm text-muted-foreground">Average Score</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-warning/10">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{Math.round(data.totalTimeSpent / 60)}m</p>
                <p className="text-sm text-muted-foreground">Time Spent</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-blue-500/10">
                <Award className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${performanceLevel.color}`}>{performanceLevel.level}</p>
                <p className="text-sm text-muted-foreground">Current Level</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Performance Insights
            </CardTitle>
            <CardDescription>Your learning progress and achievements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">{data.averageScore}%</span>
              </div>
              <Progress value={data.averageScore} className="h-2" />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Best Score</span>
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  {data.bestScore}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Current Streak</span>
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  {data.currentStreak} days
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Strongest Subject</span>
                <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/20">
                  {data.strongestSubject}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Focus Area</span>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">
                  {data.weakestSubject}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Subject Performance
            </CardTitle>
            <CardDescription>Performance breakdown by subject</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.subjectPerformance.map((subject) => (
              <div key={subject.subject} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{subject.subject}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{subject.averageScore}%</span>
                    <Badge variant="outline" className="text-xs">
                      {subject.quizzesTaken} quizzes
                    </Badge>
                  </div>
                </div>
                <Progress value={subject.averageScore} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Recent Quiz Activity
          </CardTitle>
          <CardDescription>Your latest quiz attempts and scores</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.recentQuizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/20">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Target className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">
                      {quiz.subject} - {quiz.topic}
                    </p>
                    <p className="text-sm text-muted-foreground">{quiz.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getDifficultyColor(quiz.difficulty)} variant="outline">
                    {quiz.difficulty}
                  </Badge>
                  <div className="text-right">
                    <p className="font-bold text-lg">{quiz.score}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

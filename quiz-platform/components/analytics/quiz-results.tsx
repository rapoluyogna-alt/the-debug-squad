"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Trophy, Clock, Target, CheckCircle, XCircle, Home, RotateCcw, TrendingUp } from "lucide-react"

interface QuizResultsProps {
  results: {
    score: number
    totalQuestions: number
    correctAnswers: number
    timePerQuestion: number[]
    answers: {
      questionId: string
      selectedAnswer: number
      isCorrect: boolean
      timeTaken: number
    }[]
    difficulty: string
    subject: string
    subTopic: string
  }
  questions: {
    id: string
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
  }[]
  onRetakeQuiz: () => void
  onBackToHome: () => void
}

export function QuizResults({ results, questions, onRetakeQuiz, onBackToHome }: QuizResultsProps) {
  const averageTime = results.timePerQuestion.reduce((a, b) => a + b, 0) / results.timePerQuestion.length
  const accuracy = (results.correctAnswers / results.totalQuestions) * 100

  const getPerformanceBadge = () => {
    if (accuracy >= 90) return { label: "Gold", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" }
    if (accuracy >= 75) return { label: "Silver", color: "bg-gray-400/10 text-gray-400 border-gray-400/20" }
    if (accuracy >= 60) return { label: "Bronze", color: "bg-amber-600/10 text-amber-600 border-amber-600/20" }
    return { label: "Keep Trying", color: "bg-red-500/10 text-red-400 border-red-500/20" }
  }

  const getDifficultyColor = (diff: string) => {
    switch (diff.toLowerCase()) {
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

  const performanceBadge = getPerformanceBadge()

  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <div className="mb-4">
              <Trophy className="h-12 w-12 text-primary mx-auto mb-2" />
              <h1 className="text-3xl font-bold">Quiz Complete!</h1>
              <p className="text-muted-foreground">
                {results.subject} - {results.subTopic}
              </p>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Badge className={getDifficultyColor(results.difficulty)} variant="outline">
                {results.difficulty.charAt(0).toUpperCase() + results.difficulty.slice(1)}
              </Badge>
              <Badge className={performanceBadge.color} variant="outline">
                {performanceBadge.label}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Score Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">{results.score}%</div>
                <p className="text-sm text-muted-foreground">Overall Score</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-success mb-2">
                  {results.correctAnswers}/{results.totalQuestions}
                </div>
                <p className="text-sm text-muted-foreground">Correct Answers</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-warning mb-2">{accuracy.toFixed(1)}%</div>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-muted-foreground mb-2">{averageTime.toFixed(1)}s</div>
                <p className="text-sm text-muted-foreground">Avg. Time</p>
              </CardContent>
            </Card>
          </div>

          {/* Performance Analysis */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Performance Analysis
              </CardTitle>
              <CardDescription>Detailed breakdown of your quiz performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Accuracy Rate</span>
                  <span className="text-sm text-muted-foreground">{accuracy.toFixed(1)}%</span>
                </div>
                <Progress value={accuracy} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Speed Performance</span>
                  <span className="text-sm text-muted-foreground">
                    {averageTime < 5 ? "Excellent" : averageTime < 7 ? "Good" : "Needs Improvement"}
                  </span>
                </div>
                <Progress value={Math.max(0, 100 - (averageTime / 10) * 100)} className="h-2" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span className="text-sm">Correct: {results.correctAnswers}</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-destructive" />
                  <span className="text-sm">Incorrect: {results.totalQuestions - results.correctAnswers}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Fastest: {Math.min(...results.timePerQuestion).toFixed(1)}s</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Slowest: {Math.max(...results.timePerQuestion).toFixed(1)}s</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Question Review */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Question by Question Review</CardTitle>
              <CardDescription>Review each question with your answers and explanations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {results.answers.map((answer, index) => {
                const question = questions.find((q) => q.id === answer.questionId)
                if (!question) return null

                return (
                  <div key={answer.questionId} className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          answer.isCorrect
                            ? "bg-success/20 text-success border border-success/30"
                            : "bg-destructive/20 text-destructive border border-destructive/30"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <h4 className="font-medium text-balance">{question.question}</h4>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {answer.timeTaken.toFixed(1)}s
                            </span>
                            <span className="flex items-center gap-1">
                              {answer.isCorrect ? (
                                <CheckCircle className="h-3 w-3 text-success" />
                              ) : (
                                <XCircle className="h-3 w-3 text-destructive" />
                              )}
                              {answer.isCorrect ? "Correct" : "Incorrect"}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {question.options.map((option, optionIndex) => {
                            let optionClass = "p-3 rounded-lg border text-sm"
                            let iconElement = null

                            if (optionIndex === question.correctAnswer) {
                              optionClass += " bg-success/10 border-success/30 text-success-foreground"
                              iconElement = <CheckCircle className="h-4 w-4 text-success" />
                            } else if (optionIndex === answer.selectedAnswer && !answer.isCorrect) {
                              optionClass += " bg-destructive/10 border-destructive/30 text-destructive-foreground"
                              iconElement = <XCircle className="h-4 w-4 text-destructive" />
                            } else {
                              optionClass += " bg-muted/20 border-border"
                            }

                            return (
                              <div key={optionIndex} className={optionClass}>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                                      {String.fromCharCode(65 + optionIndex)}
                                    </span>
                                    <span className="text-pretty">{option}</span>
                                  </div>
                                  {iconElement}
                                </div>
                              </div>
                            )
                          })}
                        </div>

                        <div className="bg-muted/20 p-4 rounded-lg">
                          <h5 className="font-medium mb-2">Explanation:</h5>
                          <p className="text-sm text-muted-foreground text-pretty">{question.explanation}</p>
                        </div>
                      </div>
                    </div>
                    {index < results.answers.length - 1 && <Separator />}
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={onRetakeQuiz} variant="outline" className="flex items-center gap-2 bg-transparent">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
            <Button onClick={onBackToHome} className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}

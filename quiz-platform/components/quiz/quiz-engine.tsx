"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle, XCircle, ArrowLeft, ArrowRight } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "easy" | "medium" | "hard"
}

interface QuizEngineProps {
  subject: string
  subTopic: string
  difficulty: "easy" | "medium" | "hard"
  questions: Question[]
  onComplete: (results: QuizResults) => void
  onBack: () => void
}

interface QuizResults {
  score: number
  totalQuestions: number
  correctAnswers: number
  timePerQuestion: number[]
  answers: { questionId: string; selectedAnswer: number; isCorrect: boolean; timeTaken: number }[]
  difficulty: string
  subject: string
  subTopic: string
}

export function QuizEngine({ subject, subTopic, difficulty, questions, onComplete, onBack }: QuizEngineProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<
    { questionId: string; selectedAnswer: number; isCorrect: boolean; timeTaken: number }[]
  >([])
  const [timeLeft, setTimeLeft] = useState(10)
  const [questionStartTime, setQuestionStartTime] = useState(Date.now())
  const [showFeedback, setShowFeedback] = useState(false)
  const [isQuizComplete, setIsQuizComplete] = useState(false)
  const { toast } = useToast()

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !showFeedback && !isQuizComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !showFeedback) {
      handleTimeUp()
    }
  }, [timeLeft, showFeedback, isQuizComplete])

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(10)
    setQuestionStartTime(Date.now())
    setSelectedAnswer(null)
    setShowFeedback(false)
  }, [currentQuestion])

  const handleTimeUp = useCallback(() => {
    const timeTaken = (Date.now() - questionStartTime) / 1000
    const newAnswer = {
      questionId: currentQ.id,
      selectedAnswer: -1, // -1 indicates no answer
      isCorrect: false,
      timeTaken,
    }

    setAnswers((prev) => [...prev, newAnswer])
    setShowFeedback(true)

    toast({
      title: "Time's Up!",
      description: "Moving to next question...",
      variant: "destructive",
    })

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1)
      } else {
        completeQuiz([...answers, newAnswer])
      }
    }, 2000)
  }, [currentQ, currentQuestion, questions.length, answers, questionStartTime, toast])

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return

    setSelectedAnswer(answerIndex)
    const timeTaken = (Date.now() - questionStartTime) / 1000
    const isCorrect = answerIndex === currentQ.correctAnswer

    const newAnswer = {
      questionId: currentQ.id,
      selectedAnswer: answerIndex,
      isCorrect,
      timeTaken,
    }

    setAnswers((prev) => [...prev, newAnswer])
    setShowFeedback(true)

    toast({
      title: isCorrect ? "Correct!" : "Incorrect",
      description: isCorrect ? "Well done!" : "Better luck next time!",
      variant: isCorrect ? "default" : "destructive",
    })
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      completeQuiz(answers)
    }
  }

  const completeQuiz = (finalAnswers: typeof answers) => {
    setIsQuizComplete(true)
    const correctAnswers = finalAnswers.filter((a) => a.isCorrect).length
    const score = Math.round((correctAnswers / questions.length) * 100)
    const timePerQuestion = finalAnswers.map((a) => a.timeTaken)

    const results: QuizResults = {
      score,
      totalQuestions: questions.length,
      correctAnswers,
      timePerQuestion,
      answers: finalAnswers,
      difficulty,
      subject,
      subTopic,
    }

    setTimeout(() => onComplete(results), 1000)
  }

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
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

  if (isQuizComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-border/50 bg-card/50 backdrop-blur-sm text-center">
          <CardContent className="p-8">
            <div className="mb-4">
              <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
              <p className="text-muted-foreground">Calculating your results...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-lg font-semibold">
                  {subject} - {subTopic}
                </h1>
                <div className="flex items-center gap-2">
                  <Badge className={getDifficultyColor(difficulty)} variant="outline">
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className={`text-lg font-mono ${timeLeft <= 3 ? "text-destructive" : "text-foreground"}`}>
                  {timeLeft}s
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto border-border/50 bg-card/50">
          <CardHeader>
            <CardTitle className="text-xl text-balance">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              {currentQ.options.map((option, index) => {
                let buttonVariant: "outline" | "default" | "destructive" | "secondary" = "outline"
                let buttonClass = "justify-start text-left h-auto p-4 hover:bg-accent/50"

                if (showFeedback) {
                  if (index === currentQ.correctAnswer) {
                    buttonVariant = "default"
                    buttonClass += " bg-success/20 border-success text-success-foreground hover:bg-success/30"
                  } else if (index === selectedAnswer && selectedAnswer !== currentQ.correctAnswer) {
                    buttonVariant = "destructive"
                    buttonClass += " bg-destructive/20 border-destructive"
                  }
                } else if (selectedAnswer === index) {
                  buttonVariant = "secondary"
                }

                return (
                  <Button
                    key={index}
                    variant={buttonVariant}
                    className={buttonClass}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showFeedback}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="text-pretty">{option}</span>
                      {showFeedback && index === currentQ.correctAnswer && (
                        <CheckCircle className="h-5 w-5 text-success ml-auto" />
                      )}
                      {showFeedback && index === selectedAnswer && selectedAnswer !== currentQ.correctAnswer && (
                        <XCircle className="h-5 w-5 text-destructive ml-auto" />
                      )}
                    </div>
                  </Button>
                )
              })}
            </div>

            {showFeedback && (
              <Card className="border-border/50 bg-muted/20">
                <CardContent className="p-4">
                  <h4 className="font-medium mb-2">Explanation:</h4>
                  <p className="text-sm text-muted-foreground text-pretty">{currentQ.explanation}</p>
                  <div className="mt-4 flex justify-end">
                    <Button onClick={handleNextQuestion}>
                      {currentQuestion < questions.length - 1 ? (
                        <>
                          Next Question
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </>
                      ) : (
                        "Complete Quiz"
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

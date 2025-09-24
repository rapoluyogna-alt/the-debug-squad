"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Play } from "lucide-react"

interface SubjectSelectionProps {
  subject: {
    id: string
    name: string
    description: string
    topics: string[]
  }
  onStartQuiz: (subTopic: string, difficulty: "easy" | "medium" | "hard") => void
  onBack: () => void
}

const difficulties = [
  {
    id: "easy",
    name: "Easy",
    description: "10 questions • Basic level",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  {
    id: "medium",
    name: "Medium",
    description: "10 questions • Intermediate level",
    color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  },
  {
    id: "hard",
    name: "Hard",
    description: "10 questions • Advanced level",
    color: "bg-red-500/10 text-red-400 border-red-500/20",
  },
]

export function SubjectSelection({ subject, onStartQuiz, onBack }: SubjectSelectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<"easy" | "medium" | "hard" | null>(null)

  const handleStartQuiz = () => {
    if (selectedTopic && selectedDifficulty) {
      onStartQuiz(selectedTopic, selectedDifficulty)
    }
  }

  return (
    <div className="min-h-screen bg-background grid-pattern">
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Subjects
            </Button>
            <div>
              <h1 className="text-xl font-semibold">{subject.name}</h1>
              <p className="text-sm text-muted-foreground">{subject.description}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Topic Selection */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Choose a Topic</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subject.topics.map((topic) => (
                <Card
                  key={topic}
                  className={`border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer ${
                    selectedTopic === topic ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedTopic(topic)}
                >
                  <CardContent className="p-4">
                    <h3 className="font-medium text-balance">{topic}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Difficulty Selection */}
          {selectedTopic && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Select Difficulty Level</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {difficulties.map((diff) => (
                  <Card
                    key={diff.id}
                    className={`border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer ${
                      selectedDifficulty === diff.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedDifficulty(diff.id as "easy" | "medium" | "hard")}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{diff.name}</CardTitle>
                        <Badge className={diff.color} variant="outline">
                          {diff.id}
                        </Badge>
                      </div>
                      <CardDescription>{diff.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Start Quiz Button */}
          {selectedTopic && selectedDifficulty && (
            <div className="text-center">
              <Card className="border-border/50 bg-card/50 max-w-md mx-auto">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Ready to Start?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Topic: <span className="font-medium">{selectedTopic}</span>
                    <br />
                    Difficulty: <span className="font-medium capitalize">{selectedDifficulty}</span>
                  </p>
                  <Button onClick={handleStartQuiz} className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

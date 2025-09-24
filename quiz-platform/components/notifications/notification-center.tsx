"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Bell,
  Trophy,
  TrendingUp,
  Calendar,
  Target,
  Award,
  Clock,
  CheckCircle,
  X,
  Settings,
  ArrowLeft,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Notification {
  id: string
  type: "achievement" | "reminder" | "update" | "streak" | "challenge"
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
}

interface NotificationCenterProps {
  onBack: () => void
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "achievement",
    title: "New Badge Earned!",
    message: "Congratulations! You've earned the 'Quiz Master' badge for completing 10 quizzes.",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    type: "streak",
    title: "5-Day Streak!",
    message: "Amazing! You've maintained a 5-day learning streak. Keep it up!",
    timestamp: "1 day ago",
    read: false,
  },
  {
    id: "3",
    type: "reminder",
    title: "Daily Quiz Reminder",
    message: "Don't forget to take your daily current affairs quiz to maintain your streak.",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: "4",
    type: "update",
    title: "New Questions Added",
    message: "15 new current affairs questions have been added to the Science & Technology category.",
    timestamp: "3 days ago",
    read: true,
  },
  {
    id: "5",
    type: "challenge",
    title: "Weekly Challenge Available",
    message: "A new weekly challenge is now available. Test your knowledge across all subjects!",
    timestamp: "1 week ago",
    read: true,
  },
]

const notificationIcons = {
  achievement: Trophy,
  reminder: Clock,
  update: TrendingUp,
  streak: Target,
  challenge: Award,
}

const notificationColors = {
  achievement: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  reminder: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  update: "bg-green-500/10 text-green-400 border-green-500/20",
  streak: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  challenge: "bg-orange-500/10 text-orange-400 border-orange-500/20",
}

export function NotificationCenter({ onBack }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [showSettings, setShowSettings] = useState(false)
  const [notificationSettings, setNotificationSettings] = useState({
    dailyReminders: true,
    achievementAlerts: true,
    streakNotifications: true,
    weeklyDigest: true,
    newContentAlerts: true,
  })
  const { toast } = useToast()

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
    )
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })))
    toast({
      title: "All notifications marked as read",
      description: "Your notification center has been cleared.",
    })
  }

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
    toast({
      title: "Notification deleted",
      description: "The notification has been removed.",
    })
  }

  const handleSettingChange = (setting: keyof typeof notificationSettings, value: boolean) => {
    setNotificationSettings((prev) => ({ ...prev, [setting]: value }))
    toast({
      title: "Settings updated",
      description: `${setting} has been ${value ? "enabled" : "disabled"}.`,
    })
  }

  if (showSettings) {
    return (
      <div className="min-h-screen bg-background grid-pattern">
        <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setShowSettings(false)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Notifications
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Notification Settings</h1>
                <p className="text-muted-foreground">Manage your notification preferences</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose what notifications you'd like to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Daily Quiz Reminders</h4>
                    <p className="text-sm text-muted-foreground">Get reminded to take your daily quiz</p>
                  </div>
                  <Switch
                    checked={notificationSettings.dailyReminders}
                    onCheckedChange={(value) => handleSettingChange("dailyReminders", value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Achievement Alerts</h4>
                    <p className="text-sm text-muted-foreground">
                      Get notified when you earn badges or reach milestones
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.achievementAlerts}
                    onCheckedChange={(value) => handleSettingChange("achievementAlerts", value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Streak Notifications</h4>
                    <p className="text-sm text-muted-foreground">Celebrate your learning streaks</p>
                  </div>
                  <Switch
                    checked={notificationSettings.streakNotifications}
                    onCheckedChange={(value) => handleSettingChange("streakNotifications", value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Weekly Digest</h4>
                    <p className="text-sm text-muted-foreground">Receive a summary of your weekly progress</p>
                  </div>
                  <Switch
                    checked={notificationSettings.weeklyDigest}
                    onCheckedChange={(value) => handleSettingChange("weeklyDigest", value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">New Content Alerts</h4>
                    <p className="text-sm text-muted-foreground">Get notified when new questions are added</p>
                  </div>
                  <Switch
                    checked={notificationSettings.newContentAlerts}
                    onCheckedChange={(value) => handleSettingChange("newContentAlerts", value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background grid-pattern">
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Notifications</h1>
                <p className="text-muted-foreground">Stay updated with your learning progress</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setShowSettings(true)}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" onClick={handleMarkAllAsRead}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark All Read
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Notification Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-primary mb-2">{unreadCount}</div>
                <p className="text-sm text-muted-foreground">Unread Notifications</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-success mb-2">{notifications.length}</div>
                <p className="text-sm text-muted-foreground">Total Notifications</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-warning mb-2">5</div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
              </CardContent>
            </Card>
          </div>

          {/* Notifications List */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Recent Notifications
              </CardTitle>
              <CardDescription>Your latest updates and achievements</CardDescription>
            </CardHeader>
            <CardContent>
              {notifications.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No notifications</h3>
                  <p className="text-muted-foreground">You're all caught up! Check back later for updates.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {notifications.map((notification) => {
                    const Icon = notificationIcons[notification.type]
                    const colorClass = notificationColors[notification.type]

                    return (
                      <div
                        key={notification.id}
                        className={`flex items-start gap-4 p-4 rounded-lg border transition-all ${
                          notification.read ? "bg-muted/20 border-border/50" : "bg-card border-primary/20 shadow-sm"
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${colorClass} border flex-shrink-0`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4
                                className={`font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                              >
                                {notification.title}
                              </h4>
                              <p className="text-sm text-muted-foreground text-pretty mt-1">{notification.message}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="outline" className="text-xs">
                                  {notification.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleMarkAsRead(notification.id)}
                                  className="h-8 w-8 p-0"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteNotification(notification.id)}
                                className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Daily Reminder
                </CardTitle>
                <CardDescription>Set up your daily quiz reminder</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline">
                  Schedule Reminder
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-success" />
                  Achievement Center
                </CardTitle>
                <CardDescription>View all your badges and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline">
                  View Achievements
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

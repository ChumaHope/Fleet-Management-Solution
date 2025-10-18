"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Mail, MessageSquare, Bell, Smartphone } from "lucide-react"

export function NotificationChannels() {
  const channels = [
    {
      id: "email",
      name: "Email Notifications",
      description: "Receive alerts via email",
      icon: Mail,
      enabled: true,
      recipients: 12,
      lastSent: "5 min ago",
    },
    {
      id: "sms",
      name: "SMS Notifications",
      description: "Receive critical alerts via text message",
      icon: MessageSquare,
      enabled: true,
      recipients: 8,
      lastSent: "15 min ago",
    },
    {
      id: "push",
      name: "Push Notifications",
      description: "Receive alerts in the mobile app",
      icon: Smartphone,
      enabled: true,
      recipients: 24,
      lastSent: "2 min ago",
    },
    {
      id: "inapp",
      name: "In-App Notifications",
      description: "Receive alerts within the dashboard",
      icon: Bell,
      enabled: true,
      recipients: 42,
      lastSent: "1 min ago",
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {channels.map((channel) => (
              <div key={channel.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <channel.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium">{channel.name}</p>
                        <Badge variant={channel.enabled ? "default" : "secondary"} className="text-xs">
                          {channel.enabled ? "Active" : "Disabled"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{channel.description}</p>
                    </div>
                  </div>
                  <Switch checked={channel.enabled} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{channel.recipients} recipients</span>
                    <span>•</span>
                    <span>Last sent: {channel.lastSent}</span>
                  </div>
                  <Button size="sm" variant="outline">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Channel Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Sent Today</p>
              <p className="text-2xl font-bold">342</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Delivery Rate</p>
              <p className="text-2xl font-bold text-chart-2">98.5%</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Avg Response Time</p>
              <p className="text-2xl font-bold">2.4 min</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { channel: "Email", count: 45, time: "5 min ago" },
              { channel: "SMS", count: 12, time: "15 min ago" },
              { channel: "Push", count: 128, time: "2 min ago" },
              { channel: "In-App", count: 157, time: "1 min ago" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg border">
                <div>
                  <p className="text-sm font-medium">{item.channel}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
                <Badge variant="secondary">{item.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

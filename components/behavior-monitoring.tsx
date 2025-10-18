"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingDown, TrendingUp, Zap } from "lucide-react"

interface Driver {
  id: string
  name: string
  incidents: number
}

export function BehaviorMonitoring({ drivers }: { drivers: Driver[] }) {
  const behaviorEvents = [
    {
      driver: "John Smith",
      driverId: "DR-1001",
      event: "Harsh Braking",
      severity: "medium",
      location: "I-95, Exit 42",
      time: "2 hours ago",
      speed: "65 mph",
    },
    {
      driver: "Sarah Johnson",
      driverId: "DR-1002",
      event: "Speeding",
      severity: "high",
      location: "Route 1, Mile 23",
      time: "4 hours ago",
      speed: "78 mph",
    },
    {
      driver: "Emily Brown",
      driverId: "DR-1004",
      event: "Rapid Acceleration",
      severity: "low",
      location: "Main St, Downtown",
      time: "6 hours ago",
      speed: "45 mph",
    },
    {
      driver: "Sarah Johnson",
      driverId: "DR-1002",
      event: "Hard Cornering",
      severity: "medium",
      location: "Highway 50, Junction 8",
      time: "8 hours ago",
      speed: "55 mph",
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Recent Behavior Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {behaviorEvents.map((event, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent/50 transition-colors"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    event.severity === "high"
                      ? "bg-destructive/20"
                      : event.severity === "medium"
                        ? "bg-chart-4/20"
                        : "bg-chart-3/20"
                  }`}
                >
                  <AlertTriangle
                    className={`h-5 w-5 ${
                      event.severity === "high"
                        ? "text-destructive"
                        : event.severity === "medium"
                          ? "text-chart-4"
                          : "text-chart-3"
                    }`}
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{event.event}</p>
                    <Badge
                      variant={
                        event.severity === "high"
                          ? "destructive"
                          : event.severity === "medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {event.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {event.driver} ({event.driverId})
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{event.location}</span>
                    <span>•</span>
                    <span>{event.speed}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Behavior Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Harsh Braking</span>
                <div className="flex items-center gap-1">
                  <TrendingDown className="h-3 w-3 text-chart-2" />
                  <span className="text-sm font-medium">-12%</span>
                </div>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-2" style={{ width: "35%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Speeding</span>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-destructive" />
                  <span className="text-sm font-medium">+8%</span>
                </div>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-destructive" style={{ width: "58%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Hard Cornering</span>
                <div className="flex items-center gap-1">
                  <TrendingDown className="h-3 w-3 text-chart-2" />
                  <span className="text-sm font-medium">-5%</span>
                </div>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-4" style={{ width: "42%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Rapid Acceleration</span>
                <div className="flex items-center gap-1">
                  <TrendingDown className="h-3 w-3 text-chart-2" />
                  <span className="text-sm font-medium">-18%</span>
                </div>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-3" style={{ width: "28%" }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Top Performers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {drivers
                .filter((d) => d.incidents === 0)
                .slice(0, 3)
                .map((driver, i) => (
                  <div key={driver.id} className="flex items-center justify-between p-2 rounded-lg border">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-chart-2/20 text-xs font-medium text-chart-2">
                        {i + 1}
                      </div>
                      <span className="text-sm font-medium">{driver.name}</span>
                    </div>
                    <Badge variant="default" className="text-xs">
                      0 incidents
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

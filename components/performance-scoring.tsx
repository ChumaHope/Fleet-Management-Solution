"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, TrendingUp, Target } from "lucide-react"

interface Driver {
  id: string
  name: string
  score: number
  incidents: number
  hoursWorked: number
  deliveries: number
}

export function PerformanceScoring({ drivers }: { drivers: Driver[] }) {
  const sortedDrivers = [...drivers].sort((a, b) => b.score - a.score)

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Driver Performance Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sortedDrivers.map((driver, index) => (
              <div
                key={driver.id}
                className="flex items-center gap-4 p-4 rounded-lg border hover:bg-accent/50 transition-colors"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg font-bold ${
                    index === 0
                      ? "bg-chart-2/20 text-chart-2"
                      : index === 1
                        ? "bg-chart-1/20 text-chart-1"
                        : index === 2
                          ? "bg-chart-4/20 text-chart-4"
                          : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium">{driver.name}</p>
                      <p className="text-xs text-muted-foreground">{driver.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{driver.score}</p>
                      <p className="text-xs text-muted-foreground">Score</p>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${driver.score >= 90 ? "bg-chart-2" : driver.score >= 75 ? "bg-chart-1" : "bg-destructive"}`}
                      style={{ width: `${driver.score}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span>{driver.deliveries} deliveries</span>
                    <span>•</span>
                    <span>{driver.hoursWorked}h worked</span>
                    <span>•</span>
                    <span>{driver.incidents} incidents</span>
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
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Score Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Safety</span>
                <span className="text-sm font-medium">35%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-2" style={{ width: "35%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Efficiency</span>
                <span className="text-sm font-medium">30%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-1" style={{ width: "30%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Compliance</span>
                <span className="text-sm font-medium">20%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-4" style={{ width: "20%" }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Customer Service</span>
                <span className="text-sm font-medium">15%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-chart-3" style={{ width: "15%" }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Performance Goals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">Fleet Average</span>
                <Badge variant="default">87.5</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Target: 90+</p>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">Zero Incidents</span>
                <Badge variant="default" className="bg-chart-2">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +15%
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">62% of drivers</p>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">On-Time Delivery</span>
                <Badge variant="default">94%</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Target: 95%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

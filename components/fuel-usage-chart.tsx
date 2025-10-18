"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp, Droplet } from "lucide-react"

export function FuelUsageChart() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Fuel Consumption Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="h-64 flex items-end justify-between gap-2">
              {[
                { month: "Jan", usage: 85, trend: "up" },
                { month: "Feb", usage: 78, trend: "down" },
                { month: "Mar", usage: 92, trend: "up" },
                { month: "Apr", usage: 88, trend: "down" },
                { month: "May", usage: 95, trend: "up" },
                { month: "Jun", usage: 82, trend: "down" },
              ].map((data, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-chart-1 rounded-t-lg transition-all hover:bg-chart-1/80"
                    style={{ height: `${data.usage}%` }}
                  />
                  <div className="text-center">
                    <p className="text-xs font-medium">{data.month}</p>
                    {data.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-destructive mx-auto mt-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-chart-2 mx-auto mt-1" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold">7,185</p>
                <p className="text-xs text-muted-foreground mt-1">Total Gallons</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-chart-2">-8%</p>
                <p className="text-xs text-muted-foreground mt-1">vs Last Month</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">8.2</p>
                <p className="text-xs text-muted-foreground mt-1">Avg MPG</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplet className="h-4 w-4" />
              Efficiency Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Best Performer</span>
                <Badge variant="default" className="bg-chart-2">
                  9.2 MPG
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">VH-3456 - Ford Transit</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Worst Performer</span>
                <Badge variant="destructive">6.8 MPG</Badge>
              </div>
              <p className="text-xs text-muted-foreground">VH-7890 - Volvo FH16</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Fleet Average</span>
                <Badge variant="secondary">8.2 MPG</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Target: 8.5 MPG</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fuel Savings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center gap-2 mb-1">
                <TrendingDown className="h-4 w-4 text-chart-2" />
                <span className="text-sm font-medium">This Month</span>
              </div>
              <p className="text-2xl font-bold text-chart-2">$1,245</p>
              <p className="text-xs text-muted-foreground mt-1">vs last month</p>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center gap-2 mb-1">
                <TrendingDown className="h-4 w-4 text-chart-2" />
                <span className="text-sm font-medium">This Year</span>
              </div>
              <p className="text-2xl font-bold text-chart-2">$8,920</p>
              <p className="text-xs text-muted-foreground mt-1">Total savings</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

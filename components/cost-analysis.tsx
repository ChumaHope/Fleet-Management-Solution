"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react"

export function CostAnalysis() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Cost Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Fuel Costs</span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-3 w-3 text-destructive" />
                    <span className="text-sm font-medium">$24,580</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-1" style={{ width: "65%" }} />
                </div>
                <p className="text-xs text-muted-foreground">65% of total operating costs</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Maintenance</span>
                  <div className="flex items-center gap-2">
                    <TrendingDown className="h-3 w-3 text-chart-2" />
                    <span className="text-sm font-medium">$8,420</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-4" style={{ width: "22%" }} />
                </div>
                <p className="text-xs text-muted-foreground">22% of total operating costs</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Insurance & Fees</span>
                  <span className="text-sm font-medium">$4,920</span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-chart-3" style={{ width: "13%" }} />
                </div>
                <p className="text-xs text-muted-foreground">13% of total operating costs</p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <span className="text-sm font-medium">Total Operating Costs</span>
                <span className="text-2xl font-bold">$37,920</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Cost per Vehicle
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { vehicle: "VH-1234", cost: "$4,258", trend: "up", change: "+5%" },
              { vehicle: "VH-9012", cost: "$4,036", trend: "down", change: "-3%" },
              { vehicle: "VH-5678", cost: "$3,044", trend: "up", change: "+8%" },
              { vehicle: "VH-3456", cost: "$2,616", trend: "down", change: "-12%" },
            ].map((vehicle, i) => (
              <div key={i} className="p-3 rounded-lg border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{vehicle.vehicle}</span>
                  <Badge variant={vehicle.trend === "up" ? "destructive" : "default"} className="text-xs">
                    {vehicle.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {vehicle.change}
                  </Badge>
                </div>
                <p className="text-lg font-bold">{vehicle.cost}</p>
                <p className="text-xs text-muted-foreground">This month</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Budget Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Monthly Budget</p>
              <p className="text-2xl font-bold">$40,000</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Spent</p>
              <p className="text-2xl font-bold">$37,920</p>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
                <div className="h-full bg-chart-2" style={{ width: "94.8%" }} />
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Remaining</p>
              <p className="text-2xl font-bold text-chart-2">$2,080</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, X } from "lucide-react"

export function AlertList() {
  const alerts = [
    {
      id: "ALT-1001",
      title: "Vehicle Maintenance Overdue",
      description: "VH-1234 requires service - 5 days overdue",
      severity: "critical",
      category: "Maintenance",
      vehicle: "VH-1234",
      time: "15 min ago",
      status: "active",
    },
    {
      id: "ALT-1002",
      title: "Driver Speeding Detected",
      description: "John Smith exceeded speed limit by 15 mph on Route 1",
      severity: "high",
      category: "Safety",
      driver: "John Smith",
      time: "1 hour ago",
      status: "active",
    },
    {
      id: "ALT-1003",
      title: "Route Delay",
      description: "Route RT-1002 is 20 minutes behind schedule due to traffic",
      severity: "medium",
      category: "Logistics",
      route: "RT-1002",
      time: "2 hours ago",
      status: "active",
    },
    {
      id: "ALT-1004",
      title: "Low Fuel Alert",
      description: "VH-5678 fuel level below 15% - refueling recommended",
      severity: "medium",
      category: "Fuel",
      vehicle: "VH-5678",
      time: "3 hours ago",
      status: "active",
    },
    {
      id: "ALT-1005",
      title: "Harsh Braking Event",
      description: "Multiple harsh braking events detected for driver Sarah Johnson",
      severity: "low",
      category: "Safety",
      driver: "Sarah Johnson",
      time: "4 hours ago",
      status: "acknowledged",
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>All Active Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium">{alert.title}</p>
                      <Badge
                        variant={
                          alert.severity === "critical" || alert.severity === "high"
                            ? "destructive"
                            : alert.severity === "medium"
                              ? "secondary"
                              : "outline"
                        }
                        className="text-xs"
                      >
                        {alert.severity}
                      </Badge>
                      {alert.status === "acknowledged" && (
                        <Badge variant="default" className="bg-chart-1 text-xs">
                          Acknowledged
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{alert.id}</p>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{alert.category}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                    {alert.vehicle && (
                      <>
                        <span>•</span>
                        <span>{alert.vehicle}</span>
                      </>
                    )}
                    {alert.driver && (
                      <>
                        <span>•</span>
                        <span>{alert.driver}</span>
                      </>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {alert.status === "active" && (
                      <>
                        <Button size="sm" variant="outline">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Acknowledge
                        </Button>
                        <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                          Resolve
                        </Button>
                      </>
                    )}
                    {alert.status === "acknowledged" && (
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        Resolve
                      </Button>
                    )}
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
            <CardTitle>Alert Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Critical</span>
                <Badge variant="destructive">5</Badge>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">High</span>
                <Badge variant="destructive">8</Badge>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Medium</span>
                <Badge variant="secondary">7</Badge>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Low</span>
                <Badge variant="outline">3</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <CheckCircle className="mr-2 h-4 w-4" />
              Acknowledge All
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent">
              <X className="mr-2 h-4 w-4" />
              Dismiss Low Priority
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

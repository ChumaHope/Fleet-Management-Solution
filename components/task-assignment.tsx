"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, User, Truck, Calendar } from "lucide-react"

export function TaskAssignment() {
  const tasks = [
    {
      id: "TSK-2001",
      title: "Warehouse Pickup",
      priority: "high",
      status: "assigned",
      driver: "John Smith",
      vehicle: "VH-1234",
      scheduledTime: "9:00 AM",
      location: "Main Warehouse",
    },
    {
      id: "TSK-2002",
      title: "Client Delivery",
      priority: "medium",
      status: "in-progress",
      driver: "Sarah Johnson",
      vehicle: "VH-9012",
      scheduledTime: "10:30 AM",
      location: "123 Business Ave",
    },
    {
      id: "TSK-2003",
      title: "Return Pickup",
      priority: "low",
      status: "pending",
      driver: "Unassigned",
      vehicle: "Unassigned",
      scheduledTime: "2:00 PM",
      location: "456 Retail St",
    },
    {
      id: "TSK-2004",
      title: "Express Delivery",
      priority: "high",
      status: "assigned",
      driver: "Mike Davis",
      vehicle: "VH-5678",
      scheduledTime: "11:00 AM",
      location: "789 Corporate Blvd",
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Task Assignment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{task.title}</p>
                      <Badge
                        variant={
                          task.priority === "high"
                            ? "destructive"
                            : task.priority === "medium"
                              ? "secondary"
                              : "outline"
                        }
                        className="text-xs"
                      >
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{task.id}</p>
                  </div>
                  <Badge
                    variant={
                      task.status === "in-progress" ? "default" : task.status === "assigned" ? "secondary" : "outline"
                    }
                  >
                    {task.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{task.driver}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{task.vehicle}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{task.scheduledTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{task.location}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {task.status === "pending" ? (
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Assign Task
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    Reschedule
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
            <CardTitle>Task Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Total Tasks</span>
                <span className="text-lg font-bold">342</span>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">In Progress</span>
                <span className="text-lg font-bold text-chart-1">94</span>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Pending</span>
                <span className="text-lg font-bold text-chart-4">128</span>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Completed Today</span>
                <span className="text-lg font-bold text-chart-2">120</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Available Resources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Available Drivers</span>
                </div>
                <Badge variant="default">24</Badge>
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Available Vehicles</span>
                </div>
                <Badge variant="default">18</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

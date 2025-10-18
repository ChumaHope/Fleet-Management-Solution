"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, MapPin, Route, Package, Filter, Download } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { RouteOptimization } from "@/components/route-optimization"
import { TaskAssignment } from "@/components/task-assignment"
import { DeliveryTracking } from "@/components/delivery-tracking"

export default function LogisticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Logistics & Dispatch</h1>
          <p className="text-muted-foreground mt-1">Optimize routes, assign tasks, and track deliveries in real-time</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Plus className="mr-2 h-4 w-4" />
                Create Route
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Route</DialogTitle>
                <DialogDescription>Plan and optimize a new delivery route</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Route Name</label>
                  <Input placeholder="Route name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Starting Location</label>
                  <Input placeholder="Address or coordinates" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Destination</label>
                  <Input placeholder="Address or coordinates" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Assign Vehicle</label>
                  <Input placeholder="Select vehicle" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Assign Driver</label>
                  <Input placeholder="Select driver" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Create Route</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="routes">
            <Route className="mr-2 h-4 w-4" />
            Route Optimization
          </TabsTrigger>
          <TabsTrigger value="tasks">
            <Package className="mr-2 h-4 w-4" />
            Task Assignment
          </TabsTrigger>
          <TabsTrigger value="tracking">
            <MapPin className="mr-2 h-4 w-4" />
            Delivery Tracking
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Routes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">94</div>
                <p className="text-xs text-muted-foreground mt-1">Currently in progress</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending Deliveries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-4">342</div>
                <p className="text-xs text-muted-foreground mt-1">Awaiting dispatch</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Completed Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">128</div>
                <p className="text-xs text-muted-foreground mt-1">On-time: 94%</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Delayed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">8</div>
                <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Active Routes Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      id: "RT-1001",
                      name: "Downtown Delivery",
                      driver: "John Smith",
                      vehicle: "VH-1234",
                      progress: 75,
                      status: "on-track",
                      eta: "2:30 PM",
                    },
                    {
                      id: "RT-1002",
                      name: "North District",
                      driver: "Sarah Johnson",
                      vehicle: "VH-9012",
                      progress: 45,
                      status: "delayed",
                      eta: "4:15 PM",
                    },
                    {
                      id: "RT-1003",
                      name: "Airport Route",
                      driver: "Mike Davis",
                      vehicle: "VH-5678",
                      progress: 90,
                      status: "on-track",
                      eta: "1:45 PM",
                    },
                    {
                      id: "RT-1004",
                      name: "Suburban Loop",
                      driver: "Emily Brown",
                      vehicle: "VH-3456",
                      progress: 30,
                      status: "on-track",
                      eta: "5:00 PM",
                    },
                  ].map((route) => (
                    <div key={route.id} className="p-4 rounded-lg border space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{route.name}</p>
                          <p className="text-xs text-muted-foreground">{route.id}</p>
                        </div>
                        <Badge variant={route.status === "on-track" ? "default" : "destructive"}>
                          {route.status === "on-track" ? "On Track" : "Delayed"}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Progress</span>
                          <span>{route.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${route.status === "on-track" ? "bg-chart-2" : "bg-destructive"}`}
                            style={{ width: `${route.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          {route.driver} • {route.vehicle}
                        </span>
                        <span>ETA: {route.eta}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">On-Time Delivery Rate</span>
                    <span className="text-sm font-medium">94%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-chart-2" style={{ width: "94%" }} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Average Delivery Time</span>
                    <span className="text-sm font-medium">2.4 hrs</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-chart-1" style={{ width: "68%" }} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Route Efficiency</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-chart-4" style={{ width: "87%" }} />
                  </div>
                </div>

                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="text-sm font-medium">Total Deliveries This Week</span>
                    <span className="text-lg font-bold">1,247</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="text-sm font-medium">Average Distance per Route</span>
                    <span className="text-lg font-bold">42 mi</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="text-sm font-medium">Fuel Efficiency</span>
                    <span className="text-lg font-bold">8.2 mpg</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="routes">
          <RouteOptimization />
        </TabsContent>

        <TabsContent value="tasks">
          <TaskAssignment />
        </TabsContent>

        <TabsContent value="tracking">
          <DeliveryTracking />
        </TabsContent>
      </Tabs>
    </div>
  )
}

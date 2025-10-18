"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Bell, Settings, Filter, Download } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { AlertList } from "@/components/alert-list"
import { AlertConfiguration } from "@/components/alert-configuration"
import { NotificationChannels } from "@/components/notification-channels"

export default function AlertsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Alerts & Notifications</h1>
          <p className="text-muted-foreground mt-1">Configure and monitor real-time alerts for your fleet operations</p>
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
                Create Alert Rule
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Alert Rule</DialogTitle>
                <DialogDescription>Set up a new alert condition for your fleet</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="ruleName">Rule Name</Label>
                  <Input id="ruleName" placeholder="e.g., Maintenance Overdue" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alertType">Alert Type</Label>
                  <Input id="alertType" placeholder="Vehicle, Driver, Route, etc." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="condition">Condition</Label>
                  <Input id="condition" placeholder="e.g., Days since maintenance > 30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="severity">Severity</Label>
                  <Input id="severity" placeholder="Low, Medium, High, Critical" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="enabled">Enable Rule</Label>
                  <Switch id="enabled" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Create Rule</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="alerts">
            <Bell className="mr-2 h-4 w-4" />
            Active Alerts
          </TabsTrigger>
          <TabsTrigger value="configuration">
            <Settings className="mr-2 h-4 w-4" />
            Configuration
          </TabsTrigger>
          <TabsTrigger value="channels">Notification Channels</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground mt-1">Requiring attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">5</div>
                <p className="text-xs text-muted-foreground mt-1">Immediate action needed</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Resolved Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">18</div>
                <p className="text-xs text-muted-foreground mt-1">Successfully handled</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Alert Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground mt-1">Active configurations</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      title: "Vehicle Maintenance Overdue",
                      description: "VH-1234 requires service - 5 days overdue",
                      severity: "high",
                      time: "15 min ago",
                      category: "Maintenance",
                    },
                    {
                      title: "Driver Speeding Detected",
                      description: "John Smith exceeded speed limit by 15 mph",
                      severity: "medium",
                      time: "1 hour ago",
                      category: "Safety",
                    },
                    {
                      title: "Route Delay",
                      description: "Route RT-1002 is 20 minutes behind schedule",
                      severity: "medium",
                      time: "2 hours ago",
                      category: "Logistics",
                    },
                    {
                      title: "Low Fuel Alert",
                      description: "VH-5678 fuel level below 15%",
                      severity: "low",
                      time: "3 hours ago",
                      category: "Fuel",
                    },
                    {
                      title: "Inspection Due",
                      description: "VH-9012 annual inspection due in 7 days",
                      severity: "low",
                      time: "5 hours ago",
                      category: "Compliance",
                    },
                  ].map((alert, i) => (
                    <div key={i} className="p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm font-medium">{alert.title}</p>
                            <Badge
                              variant={
                                alert.severity === "high"
                                  ? "destructive"
                                  : alert.severity === "medium"
                                    ? "secondary"
                                    : "outline"
                              }
                              className="text-xs"
                            >
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{alert.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{alert.category}</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alert Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { category: "Maintenance", count: 8, severity: "high", color: "bg-destructive" },
                  { category: "Safety", count: 6, severity: "medium", color: "bg-chart-4" },
                  { category: "Logistics", count: 5, severity: "medium", color: "bg-chart-1" },
                  { category: "Fuel", count: 3, severity: "low", color: "bg-chart-3" },
                  { category: "Compliance", count: 1, severity: "low", color: "bg-muted-foreground" },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{item.category}</span>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            item.severity === "high"
                              ? "destructive"
                              : item.severity === "medium"
                                ? "secondary"
                                : "outline"
                          }
                          className="text-xs"
                        >
                          {item.count}
                        </Badge>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full ${item.color}`} style={{ width: `${(item.count / 23) * 100}%` }} />
                    </div>
                  </div>
                ))}

                <div className="pt-4 border-t">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-sm font-medium mb-1">Average Response Time</p>
                    <p className="text-2xl font-bold">24 min</p>
                    <p className="text-xs text-muted-foreground mt-1">Target: 30 min</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts">
          <AlertList />
        </TabsContent>

        <TabsContent value="configuration">
          <AlertConfiguration />
        </TabsContent>

        <TabsContent value="channels">
          <NotificationChannels />
        </TabsContent>
      </Tabs>
    </div>
  )
}

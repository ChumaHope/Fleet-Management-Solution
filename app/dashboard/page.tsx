"use client"

import { useVehicles, useDrivers, useAlerts, useTasks } from "@/lib/hooks/use-api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Users, MapPin, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const { data: vehicles, isLoading: vehiclesLoading } = useVehicles()
  const { data: drivers, isLoading: driversLoading } = useDrivers()
  const { data: alerts, isLoading: alertsLoading } = useAlerts({ status: "active" })
  const { data: tasks, isLoading: tasksLoading } = useTasks({ status: "active" })

  const activeVehicles = vehicles?.filter((v: any) => v.status === "active").length || 0
  const activeDrivers = drivers?.filter((d: any) => d.status === "active").length || 0
  const activeRoutes = tasks?.length || 0
  const activeAlerts = alerts?.length || 0

  const stats = [
    {
      title: "Active Vehicles",
      value: vehiclesLoading ? "..." : activeVehicles.toString(),
      change: "+12%",
      trend: "up",
      icon: Truck,
      color: "text-chart-1",
    },
    {
      title: "Active Drivers",
      value: driversLoading ? "..." : activeDrivers.toString(),
      change: "+5%",
      trend: "up",
      icon: Users,
      color: "text-chart-2",
    },
    {
      title: "Active Routes",
      value: tasksLoading ? "..." : activeRoutes.toString(),
      change: "-3%",
      trend: "down",
      icon: MapPin,
      color: "text-chart-3",
    },
    {
      title: "Active Alerts",
      value: alertsLoading ? "..." : activeAlerts.toString(),
      change: "+8%",
      trend: "up",
      icon: AlertTriangle,
      color: "text-destructive",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance">Fleet Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Real-time insights and performance metrics for your fleet operations
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 mt-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-chart-2" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span className={`text-xs ${stat.trend === "up" ? "text-chart-2" : "text-destructive"}`}>
                  {stat.change}
                </span>
                <span className="text-xs text-muted-foreground">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            {alertsLoading ? (
              <p className="text-sm text-muted-foreground">Loading alerts...</p>
            ) : alerts && alerts.length > 0 ? (
              <div className="space-y-4">
                {alerts.slice(0, 4).map((alert: any) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{alert.title}</p>
                      <p className="text-xs text-muted-foreground">{alert.message}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          alert.severity === "critical"
                            ? "destructive"
                            : alert.severity === "warning"
                              ? "secondary"
                              : "default"
                        }
                        className="text-xs"
                      >
                        {alert.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(alert.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No active alerts</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors">
              <p className="text-sm font-medium">Add New Vehicle</p>
              <p className="text-xs text-muted-foreground">Register a new vehicle to the fleet</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors">
              <p className="text-sm font-medium">Schedule Maintenance</p>
              <p className="text-xs text-muted-foreground">Plan upcoming service appointments</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors">
              <p className="text-sm font-medium">Create Route</p>
              <p className="text-xs text-muted-foreground">Optimize a new delivery route</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors">
              <p className="text-sm font-medium">View Reports</p>
              <p className="text-xs text-muted-foreground">Access analytics and insights</p>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { useDrivers } from "@/lib/hooks/use-api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, UserCircle, TrendingUp, AlertTriangle, Filter, Download } from "lucide-react"
import { DriverProfile } from "@/components/driver-profile"
import { BehaviorMonitoring } from "@/components/behavior-monitoring"
import { PerformanceScoring } from "@/components/performance-scoring"

export default function DriversPage() {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | undefined>()

  const { data: drivers, isLoading, error } = useDrivers({ status: statusFilter })

  const totalDrivers = drivers?.length || 0
  const activeDrivers = drivers?.filter((d: any) => d.status === "active").length || 0
  const avgScore = drivers?.length
    ? (drivers.reduce((sum: number, d: any) => sum + (d.safety_score || 0), 0) / drivers.length).toFixed(1)
    : "0"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Driver Management</h1>
          <p className="text-muted-foreground mt-1">Monitor driver performance, behavior, and compliance</p>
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
                Add Driver
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Driver</DialogTitle>
                <DialogDescription>Register a new driver to your fleet</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input placeholder="Driver name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="email@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone</label>
                  <Input placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">License Number</label>
                  <Input placeholder="DL-XXXXXX" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Register Driver</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="profiles">
            <UserCircle className="mr-2 h-4 w-4" />
            Profiles
          </TabsTrigger>
          <TabsTrigger value="behavior">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Behavior
          </TabsTrigger>
          <TabsTrigger value="performance">
            <TrendingUp className="mr-2 h-4 w-4" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Drivers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{isLoading ? "..." : totalDrivers}</div>
                <p className="text-xs text-muted-foreground mt-1">Registered drivers</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">{isLoading ? "..." : activeDrivers}</div>
                <p className="text-xs text-muted-foreground mt-1">Currently on duty</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-1">{isLoading ? "..." : avgScore}</div>
                <p className="text-xs text-muted-foreground mt-1">Performance rating</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Incidents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">-</div>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Driver Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Loading drivers...</p>
              ) : error ? (
                <p className="text-sm text-destructive">Error loading drivers: {error.message}</p>
              ) : drivers && drivers.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>License Number</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Vehicle</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Total Trips</TableHead>
                      <TableHead>Distance</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {drivers.map((driver: any) => (
                      <TableRow key={driver.id}>
                        <TableCell className="font-medium">{driver.license_number}</TableCell>
                        <TableCell>{driver.user?.full_name || "N/A"}</TableCell>
                        <TableCell>
                          <Badge variant={driver.status === "active" ? "default" : "secondary"}>{driver.status}</Badge>
                        </TableCell>
                        <TableCell>{driver.assigned_vehicle?.vehicle_number || "Unassigned"}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className={`h-full ${driver.safety_score >= 90 ? "bg-chart-2" : driver.safety_score >= 75 ? "bg-chart-4" : "bg-destructive"}`}
                                style={{ width: `${driver.safety_score}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{driver.safety_score?.toFixed(0)}</span>
                          </div>
                        </TableCell>
                        <TableCell>{driver.total_trips}</TableCell>
                        <TableCell>{driver.total_distance?.toLocaleString()} mi</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedDriver(driver.id)}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-sm text-muted-foreground">No drivers found</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profiles">
          <DriverProfile drivers={drivers || []} />
        </TabsContent>

        <TabsContent value="behavior">
          <BehaviorMonitoring drivers={drivers || []} />
        </TabsContent>

        <TabsContent value="performance">
          <PerformanceScoring drivers={drivers || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

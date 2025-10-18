"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Wrench } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface Vehicle {
  id: string
  model: string
  lastMaintenance: string
  nextMaintenance: string
  mileage: string
}

export function MaintenanceSchedule({ vehicles }: { vehicles: Vehicle[] }) {
  const upcomingMaintenance = vehicles
    .map((v) => ({
      ...v,
      daysUntil: Math.floor((new Date(v.nextMaintenance).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
    }))
    .sort((a, b) => a.daysUntil - b.daysUntil)

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Maintenance Schedule</CardTitle>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Service
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule Maintenance</DialogTitle>
                <DialogDescription>Plan a service appointment for a vehicle</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Vehicle ID</label>
                  <Input placeholder="Select vehicle" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Service Type</label>
                  <Input placeholder="Oil change, tire rotation, etc." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Scheduled Date</label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Notes</label>
                  <Textarea placeholder="Additional details..." />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Schedule Service</Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingMaintenance.map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Wrench className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{vehicle.id}</p>
                    <p className="text-xs text-muted-foreground">{vehicle.model}</p>
                    <p className="text-xs text-muted-foreground">Mileage: {vehicle.mileage}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <Badge variant={vehicle.daysUntil <= 7 ? "destructive" : "secondary"} className="mb-1">
                    {vehicle.daysUntil <= 0 ? "Overdue" : `${vehicle.daysUntil} days`}
                  </Badge>
                  <p className="text-xs text-muted-foreground">Next: {vehicle.nextMaintenance}</p>
                  <p className="text-xs text-muted-foreground">Last: {vehicle.lastMaintenance}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Service History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { vehicle: "VH-1234", service: "Oil Change", date: "2024-01-15", cost: "$120" },
              { vehicle: "VH-5678", service: "Tire Rotation", date: "2024-02-01", cost: "$80" },
              { vehicle: "VH-9012", service: "Brake Service", date: "2024-01-20", cost: "$350" },
              { vehicle: "VH-3456", service: "Inspection", date: "2024-01-10", cost: "$50" },
            ].map((record, i) => (
              <div key={i} className="p-3 rounded-lg border space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{record.vehicle}</p>
                  <p className="text-sm font-medium text-chart-2">{record.cost}</p>
                </div>
                <p className="text-xs text-muted-foreground">{record.service}</p>
                <p className="text-xs text-muted-foreground">{record.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

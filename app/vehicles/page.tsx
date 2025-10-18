"use client"

import { useState } from "react"
import { useVehicles } from "@/lib/hooks/use-api"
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
import { Plus, MapPin, Wrench, ClipboardCheck, Filter, Download } from "lucide-react"
import { VehicleMap } from "@/components/vehicle-map"
import { MaintenanceSchedule } from "@/components/maintenance-schedule"
import { InspectionForm } from "@/components/inspection-form"

export default function VehiclesPage() {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | undefined>()

  const { data: vehicles, isLoading, error, mutate } = useVehicles({ status: statusFilter })

  const totalVehicles = vehicles?.length || 0
  const activeVehicles = vehicles?.filter((v: any) => v.status === "active").length || 0
  const maintenanceVehicles = vehicles?.filter((v: any) => v.status === "maintenance").length || 0
  const inactiveVehicles = vehicles?.filter((v: any) => v.status === "inactive").length || 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Vehicle Management</h1>
          <p className="text-muted-foreground mt-1">Track, monitor, and manage your entire fleet in real-time</p>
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
                Add Vehicle
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Vehicle</DialogTitle>
                <DialogDescription>Register a new vehicle to your fleet</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Vehicle Number</label>
                  <Input placeholder="VH-XXXX" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Make</label>
                  <Input placeholder="Volvo, Mercedes, etc." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Model</label>
                  <Input placeholder="Vehicle model" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">License Plate</label>
                  <Input placeholder="ABC-1234" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Register Vehicle</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tracking">
            <MapPin className="mr-2 h-4 w-4" />
            GPS Tracking
          </TabsTrigger>
          <TabsTrigger value="maintenance">
            <Wrench className="mr-2 h-4 w-4" />
            Maintenance
          </TabsTrigger>
          <TabsTrigger value="inspections">
            <ClipboardCheck className="mr-2 h-4 w-4" />
            Inspections
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Vehicles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{isLoading ? "..." : totalVehicles}</div>
                <p className="text-xs text-muted-foreground mt-1">Across all locations</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">{isLoading ? "..." : activeVehicles}</div>
                <p className="text-xs text-muted-foreground mt-1">Currently on routes</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Maintenance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-4">{isLoading ? "..." : maintenanceVehicles}</div>
                <p className="text-xs text-muted-foreground mt-1">In service</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Inactive</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-muted-foreground">{isLoading ? "..." : inactiveVehicles}</div>
                <p className="text-xs text-muted-foreground mt-1">Not in use</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Fleet Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Loading vehicles...</p>
              ) : error ? (
                <p className="text-sm text-destructive">Error loading vehicles: {error.message}</p>
              ) : vehicles && vehicles.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vehicle Number</TableHead>
                      <TableHead>Make</TableHead>
                      <TableHead>Model</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>License Plate</TableHead>
                      <TableHead>Mileage</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vehicles.map((vehicle: any) => (
                      <TableRow key={vehicle.id}>
                        <TableCell className="font-medium">{vehicle.vehicle_number}</TableCell>
                        <TableCell>{vehicle.make}</TableCell>
                        <TableCell>{vehicle.model}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              vehicle.status === "active"
                                ? "default"
                                : vehicle.status === "maintenance"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {vehicle.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{vehicle.license_plate}</TableCell>
                        <TableCell>{vehicle.current_mileage?.toLocaleString()} mi</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedVehicle(vehicle.id)}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-sm text-muted-foreground">No vehicles found</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking">
          <VehicleMap vehicles={vehicles || []} />
        </TabsContent>

        <TabsContent value="maintenance">
          <MaintenanceSchedule vehicles={vehicles || []} />
        </TabsContent>

        <TabsContent value="inspections">
          <InspectionForm />
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation } from "lucide-react"
import { api } from "@/lib/api-client"

interface Vehicle {
  id: string
  vehicle_number?: string
  type?: string
  model?: string
  make?: string
  status: string
  location?: string
  driver?: string
}

export function VehicleMap({ vehicles }: { vehicles: Vehicle[] }) {
  const [mapUrl, setMapUrl] = useState<string | null>(null)

  useEffect(() => {
    const activeVehicles = vehicles.filter((v) => v.status === "active")

    if (activeVehicles.length > 0) {
      // Create markers for active vehicles (using mock coordinates for demo)
      const markers = activeVehicles
        .slice(0, 10) // Limit to 10 markers for API constraints
        .map((v, i) => {
          // Mock coordinates - in production, these would come from GPS data
          const lat = 40.7128 + (Math.random() - 0.5) * 0.5
          const lng = -74.006 + (Math.random() - 0.5) * 0.5
          return `color:blue|label:${i + 1}|${lat},${lng}`
        })
        .join("|")

      const center = "40.7128,-74.0060" // New York City center
      const url = api.maps.staticMap(center, {
        zoom: "11",
        size: "800x600",
        markers: markers,
      })

      setMapUrl(url)
    }
  }, [vehicles])

  const activeVehicles = vehicles.filter((v) => v.status === "active")

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Real-Time GPS Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
            {mapUrl ? (
              <img src={mapUrl || "/placeholder.svg"} alt="Fleet tracking map" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Navigation className="h-12 w-12 mx-auto text-primary animate-pulse" />
                  <p className="text-sm font-medium">Loading GPS Tracking...</p>
                  <p className="text-xs text-muted-foreground">{activeVehicles.length} vehicles to track</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Vehicles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {activeVehicles.length > 0 ? (
              activeVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex items-start gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{vehicle.vehicle_number || vehicle.id}</p>
                      <Badge variant="default" className="text-xs">
                        Active
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {vehicle.make} {vehicle.model}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {vehicle.location || "Location updating..."}
                    </p>
                    {vehicle.driver && <p className="text-xs text-muted-foreground">Driver: {vehicle.driver}</p>}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No active vehicles to track</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

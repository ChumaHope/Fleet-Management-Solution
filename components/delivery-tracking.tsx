"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, CheckCircle, Clock, Upload } from "lucide-react"

export function DeliveryTracking() {
  const deliveries = [
    {
      id: "DEL-3001",
      customer: "Acme Corp",
      address: "123 Business Ave, New York, NY",
      status: "delivered",
      driver: "John Smith",
      vehicle: "VH-1234",
      deliveryTime: "10:45 AM",
      proof: true,
    },
    {
      id: "DEL-3002",
      customer: "Tech Solutions Inc",
      address: "456 Innovation Dr, Boston, MA",
      status: "in-transit",
      driver: "Sarah Johnson",
      vehicle: "VH-9012",
      eta: "2:30 PM",
      proof: false,
    },
    {
      id: "DEL-3003",
      customer: "Retail Plus",
      address: "789 Commerce St, Philadelphia, PA",
      status: "pending",
      driver: "Unassigned",
      vehicle: "Unassigned",
      scheduledTime: "4:00 PM",
      proof: false,
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Delivery Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {deliveries.map((delivery) => (
              <div key={delivery.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{delivery.customer}</p>
                      <Badge
                        variant={
                          delivery.status === "delivered"
                            ? "default"
                            : delivery.status === "in-transit"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {delivery.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{delivery.id}</p>
                  </div>
                  {delivery.proof && (
                    <Badge variant="default" className="bg-chart-2">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Proof Uploaded
                    </Badge>
                  )}
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span className="text-sm text-muted-foreground">{delivery.address}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Driver</p>
                    <p className="text-sm font-medium">{delivery.driver}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Vehicle</p>
                    <p className="text-sm font-medium">{delivery.vehicle}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      {delivery.status === "delivered"
                        ? "Delivered"
                        : delivery.status === "in-transit"
                          ? "ETA"
                          : "Scheduled"}
                    </p>
                    <p className="text-sm font-medium">
                      {delivery.deliveryTime || delivery.eta || delivery.scheduledTime}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Track Location
                  </Button>
                  {delivery.status === "delivered" && delivery.proof && (
                    <Button size="sm" variant="outline">
                      View Proof
                    </Button>
                  )}
                  {delivery.status === "in-transit" && !delivery.proof && (
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Upload className="h-3 w-3 mr-1" />
                      Upload Proof
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Delivery Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="h-4 w-4 text-chart-2" />
                <span className="text-sm font-medium">Completed</span>
              </div>
              <p className="text-2xl font-bold">128</p>
              <p className="text-xs text-muted-foreground mt-1">Today</p>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-chart-1" />
                <span className="text-sm font-medium">In Transit</span>
              </div>
              <p className="text-2xl font-bold">94</p>
              <p className="text-xs text-muted-foreground mt-1">Active deliveries</p>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="h-4 w-4 text-chart-4" />
                <span className="text-sm font-medium">Pending</span>
              </div>
              <p className="text-2xl font-bold">120</p>
              <p className="text-xs text-muted-foreground mt-1">Awaiting dispatch</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Proof of Delivery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">With Proof</span>
                <span className="text-lg font-bold text-chart-2">94%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
                <div className="h-full bg-chart-2" style={{ width: "94%" }} />
              </div>
            </div>

            <div className="p-3 rounded-lg border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Missing Proof</span>
                <span className="text-lg font-bold text-destructive">6%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
                <div className="h-full bg-destructive" style={{ width: "6%" }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

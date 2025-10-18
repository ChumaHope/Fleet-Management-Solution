"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation, Clock, TrendingUp, MapPin } from "lucide-react"

export function RouteOptimization() {
  const routes = [
    {
      id: "RT-1001",
      name: "Downtown Delivery",
      stops: 12,
      distance: "45 mi",
      duration: "3.2 hrs",
      optimized: true,
      savings: "15 min",
      traffic: "moderate",
    },
    {
      id: "RT-1002",
      name: "North District",
      stops: 8,
      distance: "32 mi",
      duration: "2.5 hrs",
      optimized: true,
      savings: "22 min",
      traffic: "heavy",
    },
    {
      id: "RT-1003",
      name: "Airport Route",
      stops: 15,
      distance: "58 mi",
      duration: "4.1 hrs",
      optimized: false,
      savings: "0 min",
      traffic: "light",
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Route Optimization</CardTitle>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Navigation className="mr-2 h-4 w-4" />
            Optimize All Routes
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {routes.map((route) => (
              <div key={route.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{route.name}</p>
                      {route.optimized && (
                        <Badge variant="default" className="bg-chart-2 text-xs">
                          Optimized
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{route.id}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Map
                  </Button>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Stops</p>
                    <p className="text-sm font-medium">{route.stops}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Distance</p>
                    <p className="text-sm font-medium">{route.distance}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="text-sm font-medium">{route.duration}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Traffic</p>
                    <Badge
                      variant={
                        route.traffic === "light"
                          ? "default"
                          : route.traffic === "moderate"
                            ? "secondary"
                            : "destructive"
                      }
                      className="text-xs"
                    >
                      {route.traffic}
                    </Badge>
                  </div>
                </div>

                {route.optimized && (
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-chart-2/10 border border-chart-2/20">
                    <TrendingUp className="h-4 w-4 text-chart-2" />
                    <span className="text-xs text-chart-2 font-medium">Saved {route.savings} with optimization</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Optimization Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-lg border">
              <p className="text-sm font-medium mb-1">Total Time Saved</p>
              <p className="text-2xl font-bold text-chart-2">2.4 hrs</p>
              <p className="text-xs text-muted-foreground mt-1">This week</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm font-medium mb-1">Distance Reduced</p>
              <p className="text-2xl font-bold text-chart-1">127 mi</p>
              <p className="text-xs text-muted-foreground mt-1">This week</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm font-medium mb-1">Fuel Savings</p>
              <p className="text-2xl font-bold text-chart-2">$342</p>
              <p className="text-xs text-muted-foreground mt-1">This week</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Traffic Conditions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { area: "Downtown", status: "heavy", delay: "+15 min" },
              { area: "North District", status: "moderate", delay: "+8 min" },
              { area: "Airport", status: "light", delay: "0 min" },
            ].map((traffic, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg border">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{traffic.area}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      traffic.status === "light"
                        ? "default"
                        : traffic.status === "moderate"
                          ? "secondary"
                          : "destructive"
                    }
                    className="text-xs"
                  >
                    {traffic.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{traffic.delay}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Award, Truck, Calendar } from "lucide-react"

interface Driver {
  id: string
  name: string
  email: string
  phone: string
  status: string
  vehicle: string
  license: string
  score: number
  hoursWorked: number
  deliveries: number
}

export function DriverProfile({ drivers }: { drivers: Driver[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {drivers.map((driver) => (
        <Card key={driver.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {driver.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{driver.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{driver.id}</p>
                </div>
              </div>
              <Badge variant={driver.status === "active" ? "default" : "secondary"}>{driver.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{driver.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{driver.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Vehicle: {driver.vehicle}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">License: {driver.license}</span>
              </div>
            </div>

            <div className="pt-3 border-t space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Performance Score</span>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-chart-2" />
                  <span className="text-sm font-semibold">{driver.score}/100</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Hours Worked</span>
                <span className="text-sm font-semibold">{driver.hoursWorked}h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Deliveries</span>
                <span className="text-sm font-semibold">{driver.deliveries}</span>
              </div>
            </div>

            <Button variant="outline" className="w-full bg-transparent">
              View Full Profile
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

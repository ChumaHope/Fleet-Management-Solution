"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, CheckCircle, AlertCircle } from "lucide-react"

export function FuelCardIntegration() {
  const fuelCards = [
    {
      id: "FC-1001",
      vehicle: "VH-1234",
      driver: "John Smith",
      cardNumber: "**** **** **** 4532",
      status: "active",
      balance: "$500.00",
      lastTransaction: "2 hours ago",
    },
    {
      id: "FC-1002",
      vehicle: "VH-9012",
      driver: "Sarah Johnson",
      cardNumber: "**** **** **** 7821",
      status: "active",
      balance: "$450.00",
      lastTransaction: "4 hours ago",
    },
    {
      id: "FC-1003",
      vehicle: "VH-5678",
      driver: "Mike Davis",
      cardNumber: "**** **** **** 3456",
      status: "suspended",
      balance: "$0.00",
      lastTransaction: "2 days ago",
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Fuel Card Management</CardTitle>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <CreditCard className="mr-2 h-4 w-4" />
            Add Fuel Card
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {fuelCards.map((card) => (
              <div key={card.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <CreditCard className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{card.cardNumber}</p>
                      <p className="text-xs text-muted-foreground">{card.id}</p>
                    </div>
                  </div>
                  <Badge variant={card.status === "active" ? "default" : "destructive"}>
                    {card.status === "active" ? (
                      <CheckCircle className="h-3 w-3 mr-1" />
                    ) : (
                      <AlertCircle className="h-3 w-3 mr-1" />
                    )}
                    {card.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Vehicle</p>
                    <p className="text-sm font-medium">{card.vehicle}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Driver</p>
                    <p className="text-sm font-medium">{card.driver}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Balance</p>
                    <p className="text-sm font-medium">{card.balance}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Last Transaction</p>
                    <p className="text-sm font-medium">{card.lastTransaction}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View Transactions
                  </Button>
                  {card.status === "active" ? (
                    <Button size="sm" variant="outline">
                      Suspend Card
                    </Button>
                  ) : (
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      Activate Card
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
            <CardTitle>Card Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Cards</p>
              <p className="text-2xl font-bold">248</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Active Cards</p>
              <p className="text-2xl font-bold text-chart-2">186</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Suspended</p>
              <p className="text-2xl font-bold text-destructive">12</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
              <p className="text-2xl font-bold">$92,450</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Integration Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { provider: "Shell Fleet Plus", status: "connected", cards: 98 },
              { provider: "BP Business Solutions", status: "connected", cards: 76 },
              { provider: "Exxon Fleet Card", status: "connected", cards: 74 },
            ].map((integration, i) => (
              <div key={i} className="p-3 rounded-lg border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{integration.provider}</span>
                  <Badge variant="default" className="bg-chart-2">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {integration.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{integration.cards} cards active</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

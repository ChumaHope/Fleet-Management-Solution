"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Fuel, DollarSign, TrendingUp, Filter, Download } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { FuelUsageChart } from "@/components/fuel-usage-chart"
import { CostAnalysis } from "@/components/cost-analysis"
import { FuelCardIntegration } from "@/components/fuel-card-integration"

export default function FuelPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Fuel & Cost Tracking</h1>
          <p className="text-muted-foreground mt-1">Monitor fuel consumption, costs, and optimize fleet efficiency</p>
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
                Log Fuel Entry
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Log Fuel Entry</DialogTitle>
                <DialogDescription>Record a fuel transaction manually</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Vehicle ID</label>
                  <Input placeholder="VH-XXXX" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Fuel Amount (gallons)</label>
                  <Input type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cost</label>
                  <Input type="number" placeholder="$0.00" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Odometer Reading</label>
                  <Input type="number" placeholder="Miles" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Input placeholder="Station name or address" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Log Entry</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="usage">
            <Fuel className="mr-2 h-4 w-4" />
            Fuel Usage
          </TabsTrigger>
          <TabsTrigger value="costs">
            <DollarSign className="mr-2 h-4 w-4" />
            Cost Analysis
          </TabsTrigger>
          <TabsTrigger value="integration">
            <TrendingUp className="mr-2 h-4 w-4" />
            Fuel Cards
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Fuel Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$24,580</div>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg Fuel Price</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$3.42</div>
                <p className="text-xs text-muted-foreground mt-1">Per gallon</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Fleet MPG</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">8.2</div>
                <p className="text-xs text-muted-foreground mt-1">Average efficiency</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Cost per Mile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$0.42</div>
                <p className="text-xs text-muted-foreground mt-1">Fleet average</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Fuel Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      vehicle: "VH-1234",
                      driver: "John Smith",
                      amount: "45.2 gal",
                      cost: "$154.68",
                      location: "Shell Station - Main St",
                      time: "2 hours ago",
                      mpg: "8.5",
                    },
                    {
                      vehicle: "VH-9012",
                      driver: "Sarah Johnson",
                      amount: "38.7 gal",
                      cost: "$132.35",
                      location: "BP - Highway 50",
                      time: "4 hours ago",
                      mpg: "8.1",
                    },
                    {
                      vehicle: "VH-5678",
                      driver: "Mike Davis",
                      amount: "52.1 gal",
                      cost: "$178.14",
                      location: "Exxon - Airport Rd",
                      time: "6 hours ago",
                      mpg: "7.9",
                    },
                  ].map((transaction, i) => (
                    <div key={i} className="p-4 rounded-lg border space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{transaction.vehicle}</p>
                          <p className="text-xs text-muted-foreground">{transaction.driver}</p>
                        </div>
                        <Badge variant="default" className="bg-chart-2">
                          {transaction.mpg} MPG
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                        <div>
                          <span className="font-medium">Amount:</span> {transaction.amount}
                        </div>
                        <div>
                          <span className="font-medium">Cost:</span> {transaction.cost}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <p>{transaction.location}</p>
                        <p>{transaction.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Fuel Consumers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { vehicle: "VH-1234", model: "Volvo FH16", consumption: "1,245 gal", cost: "$4,258", mpg: "8.5" },
                    {
                      vehicle: "VH-9012",
                      model: "Scania R500",
                      consumption: "1,180 gal",
                      cost: "$4,036",
                      mpg: "8.1",
                    },
                    {
                      vehicle: "VH-5678",
                      model: "Mercedes Sprinter",
                      consumption: "890 gal",
                      cost: "$3,044",
                      mpg: "7.9",
                    },
                    { vehicle: "VH-3456", model: "Ford Transit", consumption: "765 gal", cost: "$2,616", mpg: "8.3" },
                  ].map((vehicle, i) => (
                    <div key={i} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-sm font-medium">{vehicle.vehicle}</p>
                          <p className="text-xs text-muted-foreground">{vehicle.model}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold">{vehicle.cost}</p>
                          <p className="text-xs text-muted-foreground">{vehicle.consumption}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Efficiency</span>
                        <Badge variant="secondary" className="text-xs">
                          {vehicle.mpg} MPG
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="usage">
          <FuelUsageChart />
        </TabsContent>

        <TabsContent value="costs">
          <CostAnalysis />
        </TabsContent>

        <TabsContent value="integration">
          <FuelCardIntegration />
        </TabsContent>
      </Tabs>
    </div>
  )
}

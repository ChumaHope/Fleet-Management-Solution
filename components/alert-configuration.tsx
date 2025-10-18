"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Settings } from "lucide-react"

export function AlertConfiguration() {
  const alertRules = [
    {
      id: "RULE-001",
      name: "Maintenance Overdue",
      description: "Alert when vehicle maintenance is overdue by more than 3 days",
      category: "Maintenance",
      severity: "high",
      enabled: true,
      triggers: 12,
    },
    {
      id: "RULE-002",
      name: "Speeding Detection",
      description: "Alert when driver exceeds speed limit by 10+ mph",
      category: "Safety",
      severity: "high",
      enabled: true,
      triggers: 8,
    },
    {
      id: "RULE-003",
      name: "Route Delay",
      description: "Alert when route is delayed by more than 15 minutes",
      category: "Logistics",
      severity: "medium",
      enabled: true,
      triggers: 15,
    },
    {
      id: "RULE-004",
      name: "Low Fuel Warning",
      description: "Alert when fuel level drops below 20%",
      category: "Fuel",
      severity: "medium",
      enabled: true,
      triggers: 6,
    },
    {
      id: "RULE-005",
      name: "Harsh Braking",
      description: "Alert after 3+ harsh braking events in a single trip",
      category: "Safety",
      severity: "low",
      enabled: false,
      triggers: 0,
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Alert Rules Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alertRules.map((rule) => (
              <div key={rule.id} className="p-4 rounded-lg border space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium">{rule.name}</p>
                      <Badge
                        variant={
                          rule.severity === "high"
                            ? "destructive"
                            : rule.severity === "medium"
                              ? "secondary"
                              : "outline"
                        }
                        className="text-xs"
                      >
                        {rule.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{rule.id}</p>
                    <p className="text-sm text-muted-foreground">{rule.description}</p>
                  </div>
                  <Switch checked={rule.enabled} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{rule.category}</span>
                    <span>•</span>
                    <span>Triggered {rule.triggers} times this month</span>
                  </div>
                  <Button size="sm" variant="outline">
                    <Settings className="h-3 w-3 mr-1" />
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Rule Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Rules</p>
              <p className="text-2xl font-bold">42</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Active Rules</p>
              <p className="text-2xl font-bold text-chart-2">38</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Disabled Rules</p>
              <p className="text-2xl font-bold text-muted-foreground">4</p>
            </div>

            <div className="p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground mb-1">Total Triggers</p>
              <p className="text-2xl font-bold">156</p>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rule Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { category: "Maintenance", count: 12 },
              { category: "Safety", count: 10 },
              { category: "Logistics", count: 8 },
              { category: "Fuel", count: 6 },
              { category: "Compliance", count: 6 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg border">
                <span className="text-sm font-medium">{item.category}</span>
                <Badge variant="secondary">{item.count} rules</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

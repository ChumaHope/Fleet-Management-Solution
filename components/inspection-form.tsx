"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ClipboardCheck, Upload } from "lucide-react"

export function InspectionForm() {
  const [formData, setFormData] = useState({
    vehicleId: "",
    inspectorName: "",
    date: "",
  })

  const inspectionItems = [
    { id: "tires", label: "Tire Condition" },
    { id: "brakes", label: "Brake System" },
    { id: "lights", label: "Lights & Signals" },
    { id: "fluids", label: "Fluid Levels" },
    { id: "engine", label: "Engine Performance" },
    { id: "body", label: "Body & Frame" },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5" />
            Vehicle Inspection Form
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle ID</Label>
                <Input
                  id="vehicleId"
                  placeholder="VH-XXXX"
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="inspectorName">Inspector Name</Label>
                <Input
                  id="inspectorName"
                  placeholder="Full name"
                  value={formData.inspectorName}
                  onChange={(e) => setFormData({ ...formData, inspectorName: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Inspection Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="space-y-4">
              <Label>Inspection Checklist</Label>
              {inspectionItems.map((item) => (
                <div key={item.id} className="p-4 rounded-lg border space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor={item.id} className="font-medium">
                      {item.label}
                    </Label>
                    <div className="flex items-center space-x-2">
                      <Checkbox id={`${item.id}-checked`} />
                      <label htmlFor={`${item.id}-checked`} className="text-sm text-muted-foreground">
                        Inspected
                      </label>
                    </div>
                  </div>
                  <RadioGroup defaultValue="pass" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pass" id={`${item.id}-pass`} />
                      <Label htmlFor={`${item.id}-pass`} className="text-sm font-normal">
                        Pass
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="fail" id={`${item.id}-fail`} />
                      <Label htmlFor={`${item.id}-fail`} className="text-sm font-normal">
                        Fail
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="attention" id={`${item.id}-attention`} />
                      <Label htmlFor={`${item.id}-attention`} className="text-sm font-normal">
                        Needs Attention
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea id="notes" placeholder="Any additional observations or concerns..." rows={4} />
            </div>

            <div className="space-y-2">
              <Label>Upload Photos</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>

            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Submit Inspection Report
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Inspections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { vehicle: "VH-1234", date: "2024-02-05", status: "Passed", inspector: "John Doe" },
              { vehicle: "VH-5678", date: "2024-02-04", status: "Failed", inspector: "Jane Smith" },
              { vehicle: "VH-9012", date: "2024-02-03", status: "Passed", inspector: "Bob Wilson" },
              { vehicle: "VH-3456", date: "2024-02-02", status: "Attention", inspector: "Alice Brown" },
            ].map((inspection, i) => (
              <div key={i} className="p-3 rounded-lg border space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{inspection.vehicle}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      inspection.status === "Passed"
                        ? "bg-chart-2/20 text-chart-2"
                        : inspection.status === "Failed"
                          ? "bg-destructive/20 text-destructive"
                          : "bg-chart-4/20 text-chart-4"
                    }`}
                  >
                    {inspection.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Inspector: {inspection.inspector}</p>
                <p className="text-xs text-muted-foreground">{inspection.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

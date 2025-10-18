export interface User {
  id: string
  email: string
  full_name?: string
  role: "admin" | "analyst" | "auditor" | "driver"
  created_at: string
  updated_at: string
}

export interface Vehicle {
  id: string
  vehicle_number: string
  make: string
  model: string
  year: number
  vin: string
  license_plate: string
  status: "active" | "maintenance" | "inactive" | "out_of_service"
  fuel_type: "gasoline" | "diesel" | "electric" | "hybrid"
  fuel_capacity?: number
  current_mileage: number
  last_service_date?: string
  next_service_date?: string
  created_at: string
  updated_at: string
}

export interface Driver {
  id: string
  user_id?: string
  license_number: string
  license_expiry: string
  phone?: string
  status: "active" | "inactive" | "suspended"
  assigned_vehicle_id?: string
  total_trips: number
  total_distance: number
  safety_score: number
  created_at: string
  updated_at: string
  user?: User
  assigned_vehicle?: Vehicle
}

export interface GPSTracking {
  id: string
  vehicle_id: string
  latitude: number
  longitude: number
  speed?: number
  heading?: number
  altitude?: number
  timestamp: string
  created_at: string
}

export interface MaintenanceRecord {
  id: string
  vehicle_id: string
  maintenance_type: string
  description?: string
  cost?: number
  service_date: string
  next_service_date?: string
  mileage_at_service?: number
  performed_by?: string
  status: "scheduled" | "in_progress" | "completed" | "cancelled"
  created_at: string
  updated_at: string
  vehicle?: Vehicle
}

export interface Inspection {
  id: string
  vehicle_id: string
  inspector_id?: string
  inspection_date: string
  inspection_type: string
  overall_status: "passed" | "failed" | "needs_attention"
  notes?: string
  created_at: string
  updated_at: string
  vehicle?: Vehicle
  inspector?: User
  items?: InspectionItem[]
}

export interface InspectionItem {
  id: string
  inspection_id: string
  item_name: string
  status: "pass" | "fail" | "warning"
  notes?: string
  created_at: string
}

export interface BehaviorEvent {
  id: string
  driver_id: string
  vehicle_id?: string
  event_type: "harsh_braking" | "rapid_acceleration" | "speeding" | "sharp_turn" | "idling"
  severity: "low" | "medium" | "high" | "critical"
  latitude?: number
  longitude?: number
  speed?: number
  timestamp: string
  created_at: string
  driver?: Driver
  vehicle?: Vehicle
}

export interface Route {
  id: string
  route_name: string
  start_location: string
  end_location: string
  waypoints?: any
  estimated_distance?: number
  estimated_duration?: number
  status: "planned" | "active" | "completed" | "cancelled"
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  route_id?: string
  driver_id?: string
  vehicle_id?: string
  task_type: "delivery" | "pickup" | "service" | "transport"
  priority: "low" | "medium" | "high" | "urgent"
  status: "pending" | "assigned" | "in_progress" | "completed" | "cancelled"
  pickup_location?: string
  delivery_location?: string
  scheduled_time?: string
  completed_time?: string
  proof_of_delivery?: string
  notes?: string
  created_at: string
  updated_at: string
  route?: Route
  driver?: Driver
  vehicle?: Vehicle
}

export interface FuelRecord {
  id: string
  vehicle_id: string
  driver_id?: string
  fuel_type: string
  quantity: number
  cost: number
  price_per_unit?: number
  odometer_reading?: number
  station_name?: string
  location?: string
  fuel_date: string
  created_at: string
  vehicle?: Vehicle
  driver?: Driver
}

export interface CostRecord {
  id: string
  vehicle_id: string
  cost_type: "fuel" | "maintenance" | "insurance" | "registration" | "tolls" | "parking" | "other"
  amount: number
  description?: string
  cost_date: string
  created_at: string
  vehicle?: Vehicle
}

export interface AlertRule {
  id: string
  rule_name: string
  rule_type:
    | "vehicle_breakdown"
    | "maintenance_due"
    | "license_expiry"
    | "speeding"
    | "harsh_driving"
    | "fuel_threshold"
    | "route_delay"
  conditions: any
  severity: "info" | "warning" | "critical"
  notification_channels: any
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Alert {
  id: string
  alert_rule_id?: string
  alert_type: string
  severity: "info" | "warning" | "critical"
  title: string
  message: string
  entity_type?: string
  entity_id?: string
  status: "active" | "acknowledged" | "resolved"
  acknowledged_by?: string
  acknowledged_at?: string
  resolved_by?: string
  resolved_at?: string
  created_at: string
  alert_rule?: AlertRule
}

export interface Notification {
  id: string
  user_id: string
  alert_id?: string
  title: string
  message: string
  type: "email" | "sms" | "push" | "in_app"
  is_read: boolean
  read_at?: string
  created_at: string
  alert?: Alert
}

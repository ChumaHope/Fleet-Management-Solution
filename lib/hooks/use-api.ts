"use client"

import useSWR from "swr"
import { api } from "@/lib/api-client"

const fetcher = (fn: () => Promise<any>) => fn()

export function useVehicles(params?: { status?: string; search?: string }) {
  return useSWR(["vehicles", params], () => api.vehicles.list(params), {
    refreshInterval: 30000, // Refresh every 30 seconds
  })
}

export function useVehicle(id: string) {
  return useSWR(id ? ["vehicle", id] : null, () => api.vehicles.get(id))
}

export function useVehicleGPS(vehicleId: string, limit?: number) {
  return useSWR(vehicleId ? ["vehicle-gps", vehicleId, limit] : null, () => api.vehicles.gps.list(vehicleId, limit), {
    refreshInterval: 5000, // Refresh every 5 seconds for real-time tracking
  })
}

export function useDrivers(params?: { status?: string }) {
  return useSWR(["drivers", params], () => api.drivers.list(params))
}

export function useDriver(id: string) {
  return useSWR(id ? ["driver", id] : null, () => api.drivers.get(id))
}

export function useDriverBehavior(driverId: string, params?: { event_type?: string; limit?: number }) {
  return useSWR(driverId ? ["driver-behavior", driverId, params] : null, () =>
    api.drivers.behavior.list(driverId, params),
  )
}

export function useRoutes(params?: { status?: string }) {
  return useSWR(["routes", params], () => api.routes.list(params))
}

export function useTasks(params?: { status?: string; driver_id?: string }) {
  return useSWR(["tasks", params], () => api.tasks.list(params), {
    refreshInterval: 15000, // Refresh every 15 seconds
  })
}

export function useFuelRecords(params?: { vehicle_id?: string }) {
  return useSWR(["fuel", params], () => api.fuel.list(params))
}

export function useCostRecords(params?: { vehicle_id?: string; cost_type?: string }) {
  return useSWR(["costs", params], () => api.costs.list(params))
}

export function useAlerts(params?: { status?: string; severity?: string }) {
  return useSWR(["alerts", params], () => api.alerts.list(params), {
    refreshInterval: 10000, // Refresh every 10 seconds
  })
}

export function useNotifications(params?: { is_read?: boolean }) {
  return useSWR(["notifications", params], () => api.notifications.list(params), {
    refreshInterval: 30000, // Refresh every 30 seconds
  })
}

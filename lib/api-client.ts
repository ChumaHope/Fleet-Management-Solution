async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`/api${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "API request failed")
  }

  return response.json()
}

export const api = {
  // Vehicles
  vehicles: {
    list: (params?: { status?: string; search?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/vehicles${query ? `?${query}` : ""}`)
    },
    get: (id: string) => fetchAPI(`/vehicles/${id}`),
    create: (data: any) => fetchAPI("/vehicles", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI(`/vehicles/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => fetchAPI(`/vehicles/${id}`, { method: "DELETE" }),
    gps: {
      list: (vehicleId: string, limit?: number) =>
        fetchAPI(`/vehicles/${vehicleId}/gps${limit ? `?limit=${limit}` : ""}`),
      create: (vehicleId: string, data: any) =>
        fetchAPI(`/vehicles/${vehicleId}/gps`, { method: "POST", body: JSON.stringify(data) }),
    },
  },

  // Drivers
  drivers: {
    list: (params?: { status?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/drivers${query ? `?${query}` : ""}`)
    },
    get: (id: string) => fetchAPI(`/drivers/${id}`),
    create: (data: any) => fetchAPI("/drivers", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI(`/drivers/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    behavior: {
      list: (driverId: string, params?: { event_type?: string; limit?: number }) => {
        const query = new URLSearchParams(params as any).toString()
        return fetchAPI(`/drivers/${driverId}/behavior${query ? `?${query}` : ""}`)
      },
      create: (driverId: string, data: any) =>
        fetchAPI(`/drivers/${driverId}/behavior`, { method: "POST", body: JSON.stringify(data) }),
    },
  },

  // Routes
  routes: {
    list: (params?: { status?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/routes${query ? `?${query}` : ""}`)
    },
    create: (data: any) => fetchAPI("/routes", { method: "POST", body: JSON.stringify(data) }),
  },

  // Tasks
  tasks: {
    list: (params?: { status?: string; driver_id?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/tasks${query ? `?${query}` : ""}`)
    },
    create: (data: any) => fetchAPI("/tasks", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetchAPI(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  },

  // Fuel
  fuel: {
    list: (params?: { vehicle_id?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/fuel${query ? `?${query}` : ""}`)
    },
    create: (data: any) => fetchAPI("/fuel", { method: "POST", body: JSON.stringify(data) }),
  },

  // Costs
  costs: {
    list: (params?: { vehicle_id?: string; cost_type?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/costs${query ? `?${query}` : ""}`)
    },
    create: (data: any) => fetchAPI("/costs", { method: "POST", body: JSON.stringify(data) }),
  },

  // Alerts
  alerts: {
    list: (params?: { status?: string; severity?: string }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/alerts${query ? `?${query}` : ""}`)
    },
    create: (data: any) => fetchAPI("/alerts", { method: "POST", body: JSON.stringify(data) }),
    acknowledge: (id: string) => fetchAPI(`/alerts/${id}/acknowledge`, { method: "POST" }),
  },

  // Notifications
  notifications: {
    list: (params?: { is_read?: boolean }) => {
      const query = new URLSearchParams(params as any).toString()
      return fetchAPI(`/notifications${query ? `?${query}` : ""}`)
    },
    markRead: (id: string) => fetchAPI(`/notifications/${id}/read`, { method: "POST" }),
  },

  // Maps
  maps: {
    geocode: (address: string) => fetchAPI(`/maps/geocode?address=${encodeURIComponent(address)}`),
    directions: (origin: string, destination: string, waypoints?: string) => {
      let url = `/maps/directions?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}`
      if (waypoints) {
        url += `&waypoints=${encodeURIComponent(waypoints)}`
      }
      return fetchAPI(url)
    },
    staticMap: (center: string, options?: { zoom?: string; size?: string; markers?: string }) => {
      let url = `/maps/static-map?center=${encodeURIComponent(center)}`
      if (options?.zoom) url += `&zoom=${options.zoom}`
      if (options?.size) url += `&size=${options.size}`
      if (options?.markers) url += `&markers=${encodeURIComponent(options.markers)}`
      return url
    },
  },
}

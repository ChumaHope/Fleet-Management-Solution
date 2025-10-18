import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const origin = searchParams.get("origin")
    const destination = searchParams.get("destination")
    const waypoints = searchParams.get("waypoints")

    if (!origin || !destination) {
      return apiError("Origin and destination parameters are required", 400)
    }

    // Use Google Maps Directions API on the server side
    const apiKey = process.env.GOOGLE_MAPS_API_KEY
    if (!apiKey) {
      return apiError("Maps API key not configured", 500)
    }

    let url = `https://maps.googleapis.com/maps/api/directions/json?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&key=${apiKey}`

    if (waypoints) {
      url += `&waypoints=${encodeURIComponent(waypoints)}`
    }

    const response = await fetch(url)
    const data = await response.json()

    if (data.status !== "OK") {
      return apiError(`Directions failed: ${data.status}`, 400)
    }

    const route = data.routes[0]
    const leg = route.legs[0]

    return apiResponse({
      distance: leg.distance.value,
      duration: leg.duration.value,
      distance_text: leg.distance.text,
      duration_text: leg.duration.text,
      polyline: route.overview_polyline.points,
      steps: leg.steps.map((step: any) => ({
        instruction: step.html_instructions,
        distance: step.distance.text,
        duration: step.duration.text,
      })),
    })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const address = searchParams.get("address")

    if (!address) {
      return apiError("Address parameter is required", 400)
    }

    // Use Google Maps Geocoding API on the server side
    const apiKey = process.env.GOOGLE_MAPS_API_KEY
    if (!apiKey) {
      return apiError("Maps API key not configured", 500)
    }

    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`,
    )

    const data = await response.json()

    if (data.status !== "OK") {
      return apiError(`Geocoding failed: ${data.status}`, 400)
    }

    return apiResponse({
      lat: data.results[0].geometry.location.lat,
      lng: data.results[0].geometry.location.lng,
      formatted_address: data.results[0].formatted_address,
    })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

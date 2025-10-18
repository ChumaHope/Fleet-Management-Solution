import { getAuthenticatedUser, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const center = searchParams.get("center")
    const zoom = searchParams.get("zoom") || "12"
    const size = searchParams.get("size") || "600x400"
    const markers = searchParams.get("markers")

    if (!center) {
      return apiError("Center parameter is required", 400)
    }

    // Use Google Maps Static API on the server side
    const apiKey = process.env.GOOGLE_MAPS_API_KEY
    if (!apiKey) {
      return apiError("Maps API key not configured", 500)
    }

    let url = `https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(center)}&zoom=${zoom}&size=${size}&key=${apiKey}`

    if (markers) {
      url += `&markers=${encodeURIComponent(markers)}`
    }

    const response = await fetch(url)

    if (!response.ok) {
      return apiError("Failed to fetch static map", 500)
    }

    const imageBuffer = await response.arrayBuffer()

    return new Response(imageBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600",
      },
    })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

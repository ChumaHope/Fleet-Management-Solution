import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const vehicleId = searchParams.get("vehicle_id")
    const costType = searchParams.get("cost_type")

    const supabase = await createClient()
    let query = supabase.from("cost_records").select("*, vehicle:vehicles(*)").order("cost_date", { ascending: false })

    if (vehicleId) {
      query = query.eq("vehicle_id", vehicleId)
    }

    if (costType) {
      query = query.eq("cost_type", costType)
    }

    const { data, error } = await query

    if (error) throw error

    return apiResponse(data)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const body = await request.json()

    const supabase = await createClient()
    const { data, error } = await supabase.from("cost_records").insert(body).select().single()

    if (error) throw error

    return apiResponse(data, 201)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const driverId = searchParams.get("driver_id")

    const supabase = await createClient()
    let query = supabase
      .from("tasks")
      .select(
        `
        *,
        route:routes(*),
        driver:drivers(*),
        vehicle:vehicles(*)
      `,
      )
      .order("created_at", { ascending: false })

    if (status) {
      query = query.eq("status", status)
    }

    if (driverId) {
      query = query.eq("driver_id", driverId)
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
    const { data, error } = await supabase.from("tasks").insert(body).select().single()

    if (error) throw error

    return apiResponse(data, 201)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

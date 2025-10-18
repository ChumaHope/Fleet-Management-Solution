import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { id } = await params
    const { searchParams } = new URL(request.url)
    const eventType = searchParams.get("event_type")
    const limit = Number.parseInt(searchParams.get("limit") || "100")

    const supabase = await createClient()
    let query = supabase
      .from("behavior_events")
      .select("*, vehicle:vehicles(*)")
      .eq("driver_id", id)
      .order("timestamp", { ascending: false })
      .limit(limit)

    if (eventType) {
      query = query.eq("event_type", eventType)
    }

    const { data, error } = await query

    if (error) throw error

    return apiResponse(data)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { id } = await params
    const body = await request.json()

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("behavior_events")
      .insert({
        driver_id: id,
        ...body,
      })
      .select()
      .single()

    if (error) throw error

    return apiResponse(data, 201)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

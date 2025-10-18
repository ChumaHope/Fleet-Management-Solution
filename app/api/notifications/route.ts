import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const isRead = searchParams.get("is_read")

    const supabase = await createClient()
    let query = supabase
      .from("notifications")
      .select("*, alert:alerts(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (isRead !== null) {
      query = query.eq("is_read", isRead === "true")
    }

    const { data, error } = await query

    if (error) throw error

    return apiResponse(data)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

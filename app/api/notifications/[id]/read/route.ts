import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { id } = await params

    const supabase = await createClient()
    const { data, error } = await supabase
      .from("notifications")
      .update({
        is_read: true,
        read_at: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single()

    if (error) throw error

    return apiResponse(data)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

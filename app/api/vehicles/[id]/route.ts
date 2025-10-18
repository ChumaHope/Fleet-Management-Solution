import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { id } = await params
    const supabase = await createClient()
    const { data, error } = await supabase.from("vehicles").select("*").eq("id", id).single()

    if (error) throw error

    return apiResponse(data)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { id } = await params
    const body = await request.json()

    const supabase = await createClient()
    const { data, error } = await supabase.from("vehicles").update(body).eq("id", id).select().single()

    if (error) throw error

    return apiResponse(data)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { id } = await params
    const supabase = await createClient()
    const { error } = await supabase.from("vehicles").delete().eq("id", id)

    if (error) throw error

    return apiResponse({ success: true })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

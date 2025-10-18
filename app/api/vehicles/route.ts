import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    const supabase = await createClient()
    let query = supabase.from("vehicles").select("*").order("created_at", { ascending: false })

    if (status) {
      query = query.eq("status", status)
    }

    if (search) {
      query = query.or(`vehicle_number.ilike.%${search}%,make.ilike.%${search}%,model.ilike.%${search}%`)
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
    const { data, error } = await supabase.from("vehicles").insert(body).select().single()

    if (error) throw error

    return apiResponse(data, 201)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

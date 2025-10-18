import { createClient } from "@/lib/supabase/server"
import { getAuthenticatedUser, apiResponse, apiError } from "@/lib/db-helpers"

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser()
    if (!user) return apiError("Unauthorized", 401)

    const { searchParams } = new URL(request.url)
    const vehicleId = searchParams.get("vehicle_id")

    const supabase = await createClient()
    let query = supabase
      .from("fuel_records")
      .select(
        `
        *,
        vehicle:vehicles(*),
        driver:drivers(*)
      `,
      )
      .order("fuel_date", { ascending: false })

    if (vehicleId) {
      query = query.eq("vehicle_id", vehicleId)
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

    // Insert fuel record
    const { data: fuelData, error: fuelError } = await supabase.from("fuel_records").insert(body).select().single()

    if (fuelError) throw fuelError

    // Update vehicle mileage if odometer reading provided
    if (body.odometer_reading && body.vehicle_id) {
      await supabase.from("vehicles").update({ current_mileage: body.odometer_reading }).eq("id", body.vehicle_id)
    }

    // Create cost record
    await supabase.from("cost_records").insert({
      vehicle_id: body.vehicle_id,
      cost_type: "fuel",
      amount: body.cost,
      description: `Fuel: ${body.quantity} ${body.fuel_type}`,
      cost_date: body.fuel_date,
    })

    return apiResponse(fuelData, 201)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

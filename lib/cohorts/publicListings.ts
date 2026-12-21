import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Cohort } from "@/lib/supabase/types";

export async function getPublicListings() {
  const db = createAdminClient();
  const { data, error } = await db.from("cohorts").select("*")
    .neq("listing_status", "draft").order("starts_on", { ascending: true });
  if (error) throw new Error("Could not load public cohorts.");
  return (data ?? []).map((c: Cohort) => ({
    id: c.id,
    title: c.name,
    program: c.listing_program || c.name,
    description: c.listing_description || "",
    startDate: c.listing_date_tba ? "TBA" : c.starts_on,
    duration: c.listing_duration || `${c.duration_weeks} ${c.duration_weeks === 1 ? "week" : "weeks"}`,
    format: c.delivery_format || "To be confirmed",
    tuition: Number(c.fee_ngn) === 0 ? "Free" : `₦${Number(c.fee_ngn).toLocaleString("en-NG")}`,
    status: c.listing_status === "open" && !c.is_open ? "full" : c.listing_status,
    curriculumId: c.curriculum_id,
    registrationOpen: c.is_open,
    applicationUrl: c.listing_application_url || null,
  }));
}

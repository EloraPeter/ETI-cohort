import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

export async function getPublicCourses() {
  const { data, error } = await createAdminClient().from("curricula")
    .select("id, name, description, catalogue_category, catalogue_level, catalogue_duration, catalogue_format, catalogue_tags")
    .eq("is_active", true).eq("catalogue_published", true).order("name");
  if (error) throw new Error("Course catalogue unavailable.");
  return (data ?? []).map((course) => ({
    id: course.id as string,
    name: course.name as string,
    description: (course.description as string | null) || "",
    category: (course.catalogue_category as string | null) || "Other",
    level: (course.catalogue_level as string | null) || "",
    duration: (course.catalogue_duration as string | null) || "",
    format: (course.catalogue_format as string | null) || "",
    tags: (course.catalogue_tags as string[] | null) || [],
  }));
}

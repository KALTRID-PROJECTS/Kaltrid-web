import { publicSupabase } from "./supabase-public";

/**
 * Projects are managed in Supabase (table: public.projects).
 * Only rows with published = true are visible (enforced by RLS).
 * Images are Cloudinary public IDs — never hard-coded files.
 */
export type Project = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  cover_image: string | null;
  gallery: string[];
  category: string | null;
  project_url: string | null;
  sort_order: number;
  published: boolean;
  created_at: string;
};

export async function getProjects(): Promise<Project[]> {
  const sb = publicSupabase();
  if (!sb) return [];
  try {
    const { data, error } = await sb
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error) return [];
    return (data ?? []) as Project[];
  } catch {
    return [];
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  const sb = publicSupabase();
  if (!sb) return null;
  try {
    const { data, error } = await sb.from("projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
    if (error) return null;
    return (data as Project) ?? null;
  } catch {
    return null;
  }
}

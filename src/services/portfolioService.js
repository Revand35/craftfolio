import { supabase, PORTFOLIO_TABLE, PORTFOLIO_BUCKET } from "@/lib/supabaseClient";

export async function getPortfolios() {
  const { data, error } = await supabase
    .from(PORTFOLIO_TABLE)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPortfolio(id) {
  const { data, error } = await supabase
    .from(PORTFOLIO_TABLE)
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

function buildStoragePath(file) {
  const ext = file.name.split(".").pop();
  const unique = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  return unique;
}

export async function uploadPortfolioImage(file) {
  const path = buildStoragePath(file);

  const { error: uploadError } = await supabase.storage
    .from(PORTFOLIO_BUCKET)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(path);
  return { path, publicUrl: data.publicUrl };
}

export async function deletePortfolioImage(path) {
  if (!path) return;
  const { error } = await supabase.storage.from(PORTFOLIO_BUCKET).remove([path]);
  if (error) throw error;
}

export async function createPortfolio({ title, description, imageFile }) {
  let image_url = null;
  let image_path = null;

  if (imageFile) {
    const uploaded = await uploadPortfolioImage(imageFile);
    image_url = uploaded.publicUrl;
    image_path = uploaded.path;
  }

  const { data, error } = await supabase
    .from(PORTFOLIO_TABLE)
    .insert([{ title, description, image_url, image_path }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updatePortfolio(id, { title, description, imageFile, previousImagePath }) {
  const payload = { title, description };

  if (imageFile) {
    const uploaded = await uploadPortfolioImage(imageFile);
    payload.image_url = uploaded.publicUrl;
    payload.image_path = uploaded.path;

    if (previousImagePath) {
      await deletePortfolioImage(previousImagePath);
    }
  }

  const { data, error } = await supabase
    .from(PORTFOLIO_TABLE)
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deletePortfolio(id, imagePath) {
  const { error } = await supabase.from(PORTFOLIO_TABLE).delete().eq("id", id);
  if (error) throw error;

  if (imagePath) {
    await deletePortfolioImage(imagePath);
  }
}

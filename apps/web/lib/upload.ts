// import { createClient } from '@supabase/supabase-js'

// export async function uploadThumbnail (image: File) {
//   const supabaseUrl = process.env.SUPABASE_URL!
//   const supabaseKey = process.env.SUPABASE_API_KEY!

//   const supabase = createClient(supabaseUrl, supabaseKey)

//   const data = await supabase.storage
//     .from('thumbnails')
//     .upload(`${image.name}_${Date.now()}`, image)

//   if (!data.data?.path) throw new Error('Failed to upload the file')

//   const urlData = await supabase.storage
//     .from('thumbnails')
//     .getPublicUrl(data.data?.path)

//   return urlData.data.publicUrl
// }

import { createClient } from "@supabase/supabase-js";

export async function uploadThumbnail(image: File) {
  const supabaseUrl = process.env.SUPABASE_URL!;
  const supabaseKey = process.env.SUPABASE_API_KEY!;

  const supabase = createClient(supabaseUrl, supabaseKey);

  // Get file extension
  const fileExt = image.name.split(".").pop();
  const fileName = `thumbnail_${Date.now()}.${fileExt}`;

  const { data, error } = await supabase.storage
    .from("thumbnails")
    .upload(fileName, image, {
      cacheControl: "3600",
      upsert: false,
      contentType: image.type,
    });

  if (error) {
    console.error("Upload error:", error);
    throw new Error("Failed to upload the file");
  }

  const { data: urlData } = await supabase.storage
    .from("thumbnails")
    .getPublicUrl(data.path);

  return urlData.publicUrl;
}

import { supabase } from "../lib/supabase";

const rakService = {
  // ==========================
  // GET ALL
  // ==========================
  async getAll() {
    const { data, error } = await supabase
      .from("rak_barang")
      .select(
        `
        id,
        kode_rak,
        lokasi,
        created_at
      `,
      )
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    return data;
  },

  // CREATE
  async create(payload) {
    const { data, error } = await supabase
      .from("rak_barang")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;

    return data;
  },

  async update(id, payload) {
    const { error } = await supabase
      .from("rak_barang")
      .update(payload)
      .eq("id", id);

    if (error) throw error;
  },

  async delete(id) {
    const { error } = await supabase.from("rak_barang").delete().eq("id", id);

    if (error) throw error;
  },
};

export default rakService;

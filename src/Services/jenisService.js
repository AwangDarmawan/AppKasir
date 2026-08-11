import { supabase } from "../lib/supabase";

const jenisService = {
  async getAll() {
    const { data, error } = await supabase
      .from("jenis_barang")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    return data;
  },

  // tambah jenis barang
  async create(payload) {
    const { data, error } = await supabase
      .from("jenis_barang")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;

    return data;
  },
  // edit
  async update(id, data) {
    const { error } = await supabase
      .from("jenis_barang")
      .update(data)
      .eq("id", id);

    if (error) throw error;
  },

  // delete
  async delete(id) {
    const { error } = await supabase.from("jenis_barang").delete().eq("id", id);

    if (error) throw error;
  },
};

export default jenisService;

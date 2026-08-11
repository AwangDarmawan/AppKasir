// import { supabase } from "../lib/supabase";

// const diskonService = {
//   async getAll() {
//     const { data, error } = await supabase.from("diskon_barang").select(`
//       id,
//       minimal_qty,
//       diskon,
//       barang (
//         id,
//         nama_barang,
//         harga,
//         jenis_barang (
//           id,
//           nama_jenis
//         )
//       )
//     `);

//     if (error) throw error;

//     return data;
//   },
//   async create(payload) {
//     const { data, error } = await supabase
//       .from("diskon_barang")
//       .insert(payload)
//       .select(
//         `
//         id,
//         barang_id,
//         minimal_qty,
//         diskon,
//         barang:barang_id (
//           id,
//           nama_barang
//         )
//       `,
//       )
//       .single();

//     if (error) throw error;

//     return data;
//   },
//   async update(id, form) {
//     const { error } = await supabase
//       .from("diskon_barang")
//       .update({
//         barang_id: form.barang_id,
//         minimal_qty: form.minimal_qty,
//         diskon: form.diskon,
//       })
//       .eq("id", id);

//     if (error) throw error;
//   },

//   async delete(id) {
//     const { error } = await supabase
//       .from("diskon_barang")
//       .delete()
//       .eq("id", id);

//     if (error) throw error;
//   },
// };

// export default diskonService;
import { supabase } from "../lib/supabase";

const diskonService = {
  async getAll() {
    const { data, error } = await supabase
      .from("diskon_barang")
      .select(
        `
        id,
        barang_id,
        minimal_qty,
        diskon,
        barang (
          id,
          nama_barang,
          harga,
          jenis_barang (
            id,
            nama_jenis
          )
        )
      `,
      )
      .order("minimal_qty", {
        ascending: true,
      });

    if (error) throw error;

    return data;
  },

  async getByBarang(barangId) {
    const { data, error } = await supabase
      .from("diskon_barang")
      .select(
        `
        id,
        barang_id,
        minimal_qty,
        diskon
      `,
      )
      .eq("barang_id", barangId)
      .order("minimal_qty", {
        ascending: true,
      });

    if (error) throw error;

    return data;
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("diskon_barang")
      .insert(payload)
      .select(
        `
        id,
        barang_id,
        minimal_qty,
        diskon,
        barang:barang_id (
          id,
          nama_barang
        )
      `,
      )
      .single();

    if (error) throw error;

    return data;
  },

  async update(id, form) {
    const { error } = await supabase
      .from("diskon_barang")
      .update({
        barang_id: form.barang_id,
        minimal_qty: form.minimal_qty,
        diskon: form.diskon,
      })
      .eq("id", id);

    if (error) throw error;
  },

  async delete(id) {
    const { error } = await supabase
      .from("diskon_barang")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },
};

export default diskonService;

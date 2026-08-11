// import { supabase } from "../lib/supabase";

// const barangService = {
//   async getAll() {
//     const { data, error } = await supabase
//       .from("barang")
//       .select(
//         `
//         *,
//         jenis_barang (
//           id,
//           nama_jenis
//         ),
//         rak_barang (
//           id,
//           kode_rak,
//           lokasi
//         )
//       `,
//       )
//       .order("created_at", {
//         ascending: false,
//       });

//     if (error) throw error;

//     return data;
//   },

//   async create(payload) {
//     const { data, error } = await supabase
//       .from("barang")
//       .insert([
//         {
//           jenis_id: payload.jenis_id,
//           rak_id: payload.rak_id,
//           nama_barang: payload.nama_barang,
//           barang_deskripsi: payload.barang_deskripsi,
//           harga: payload.harga,
//           satuan_kecil: payload.satuan_kecil,
//           stock: payload.stock,
//           expired: payload.expired,
//         },
//       ])
//       .select()
//       .single();

//     if (error) throw error;

//     return data;
//   },
//   async update(id, payload) {
//     const { data, error } = await supabase
//       .from("barang")
//       .update({
//         jenis_id: payload.jenis_id,
//         rak_id: payload.rak_id,
//         nama_barang: payload.nama_barang,
//         barang_deskripsi: payload.barang_deskripsi,
//         harga: payload.harga,
//         satuan_kecil: payload.satuan_kecil,
//         stock: payload.stock,
//         expired: payload.expired,
//       })
//       .eq("id", id)
//       .select()
//       .single();

//     if (error) throw error;

//     return data;
//   },

//   async delete(id) {
//     const { error } = await supabase.from("barang").delete().eq("id", id);

//     if (error) throw error;
//   },
// };

// export default barangService;
import { supabase } from "../lib/supabase";

const barangService = {
  // =========================================
  // GET ALL
  // =========================================

  async getAll() {
    const { data, error } = await supabase
      .from("barang")
      .select(
        `
        *,
        jenis_barang (
          id,
          nama_jenis
        ),
        rak_barang (
          id,
          kode_rak,
          lokasi
        )
      `,
      )
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    return data;
  },

  // =========================================
  // CREATE
  // =========================================

  async create(payload) {
    const { data, error } = await supabase
      .from("barang")
      .insert([
        {
          jenis_id: payload.jenis_id,
          rak_id: payload.rak_id,
          nama_barang: payload.nama_barang,
          barang_deskripsi: payload.barang_deskripsi,

          // Harga satuan kecil
          harga: payload.harga,

          // Satuan
          satuan_kecil: payload.satuan_kecil,
          satuan_besar: payload.satuan_besar,
          isi_satuan_besar: payload.isi_satuan_besar,
          harga_satuan_besar: payload.harga_satuan_besar,

          // Stock disimpan dalam satuan kecil
          stock: payload.stock,

          expired: payload.expired,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return data;
  },

  // =========================================
  // UPDATE
  // =========================================

  async update(id, payload) {
    const { data, error } = await supabase
      .from("barang")
      .update({
        jenis_id: payload.jenis_id,
        rak_id: payload.rak_id,
        nama_barang: payload.nama_barang,
        barang_deskripsi: payload.barang_deskripsi,

        harga: payload.harga,

        satuan_kecil: payload.satuan_kecil,
        satuan_besar: payload.satuan_besar,
        isi_satuan_besar: payload.isi_satuan_besar,
        harga_satuan_besar: payload.harga_satuan_besar,

        stock: payload.stock,

        expired: payload.expired,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return data;
  },

  // =========================================
  // DELETE
  // =========================================

  async delete(id) {
    const { error } = await supabase.from("barang").delete().eq("id", id);

    if (error) throw error;
  },
};

export default barangService;

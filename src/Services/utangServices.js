import { supabase } from "../lib/supabase";

const utangService = {
  // =========================================
  // GET DATA UTANG
  // =========================================

  async getUtang() {
    const { data, error } = await supabase
      .from("transaksi")
      .select(
        `
          id,
          kode_transaksi,
          nama_pembeli,
          total_harga,
          uang_diterima,
          kembalian,
          created_at
        `,
      )
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    // HANYA YANG BELUM LUNAS
    return data.filter(
      (item) => Number(item.uang_diterima) < Number(item.total_harga),
    );
  },

  // =========================================
  // BAYAR UTANG
  // =========================================

  async bayarUtang(id, nominalPembayaran) {
    // =========================================
    // AMBIL TRANSAKSI
    // =========================================

    const { data: transaksi, error: getError } = await supabase
      .from("transaksi")
      .select(
        `
        id,
        total_harga,
        uang_diterima
      `,
      )
      .eq("id", id)
      .single();

    if (getError) throw getError;

    const totalHarga = Number(transaksi.total_harga) || 0;

    const uangSebelumnya = Number(transaksi.uang_diterima) || 0;

    const pembayaran = Number(nominalPembayaran) || 0;

    // =========================================
    // VALIDASI
    // =========================================

    if (pembayaran <= 0) {
      throw new Error("Nominal pembayaran harus lebih dari 0.");
    }

    // =========================================
    // HITUNG
    // NOMINAL PEMBAYARAN TIDAK DIBATASI
    // =========================================

    const totalDibayar = uangSebelumnya + pembayaran;

    const sisaUtang = Math.max(totalHarga - totalDibayar, 0);

    const kembalian = Math.max(totalDibayar - totalHarga, 0);

    // =========================================
    // SIMPAN RIWAYAT PEMBAYARAN
    // =========================================

    const { data: pembayaranData, error: pembayaranError } = await supabase
      .from("pembayaran_utang")
      .insert({
        transaksi_id: id,
        nominal_pembayaran: pembayaran,
        total_dibayar: totalDibayar,
        sisa_utang: sisaUtang,
        kembalian: kembalian,
      })
      .select()
      .single();

    if (pembayaranError) {
      throw pembayaranError;
    }

    // =========================================
    // UPDATE TRANSAKSI
    // =========================================

    const { data: transaksiUpdate, error: updateError } = await supabase
      .from("transaksi")
      .update({
        uang_diterima: totalDibayar,
        kembalian: kembalian,
      })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      throw updateError;
    }

    return {
      transaksi: transaksiUpdate,
      pembayaran: pembayaranData,
    };
  },

  // =========================================
  // RIWAYAT PEMBAYARAN
  // =========================================

  async getRiwayatPembayaran(transaksiId) {
    const { data, error } = await supabase
      .from("pembayaran_utang")
      .select(
        `
          id,
          transaksi_id,
          nominal_pembayaran,
          total_dibayar,
          sisa_utang,
          kembalian,
          created_at
        `,
      )
      .eq("transaksi_id", transaksiId)
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    return data;
  },
};

export default utangService;

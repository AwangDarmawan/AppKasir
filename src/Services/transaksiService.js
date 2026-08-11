import { supabase } from "../Lib/supabase";

const transaksiService = {
  async getAll() {
    const { data, error } = await supabase
      .from("transaksi")
      .select(
        `
        *,
        detail_transaksi (
          id,
          qty,
          jenis_satuan,
          harga_saat_transaksi,
          subtotal,
          diskon_persen,
          diskon_nominal,
          barang (
            id,
            nama_barang,
            satuan_kecil,
          satuan_besar,
          isi_satuan_besar
          )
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
  // Search Transaksi berdasarkan Nama Pembeli
  // =========================================
  async searchByNamaPembeli(keyword) {
    const { data, error } = await supabase
      .from("transaksi")
      .select(
        `
        *,
        detail_transaksi (
          id,
          qty,
          harga_saat_transaksi,
          subtotal,
          diskon_persen,
          diskon_nominal,
          barang (
            id,
            nama_barang
          )
        )
      `,
      )
      .ilike("nama_pembeli", `%${keyword}%`)
      .order("created_at", {
        ascending: false,
      });

    if (error) throw error;

    return data;
  },
  async create(payload) {
    const total_harga = payload.barang.reduce(
      (total, item) => total + item.subtotal,
      0,
    );

    const kembalian = Number(payload.uang_diterima) - total_harga;

    const { data: transaksi, error: trxError } = await supabase
      .from("transaksi")
      .insert([
        {
          kode_transaksi: `TRX-${Date.now()}`,
          nama_pembeli: payload.nama_pembeli,
          total_harga,
          uang_diterima: Number(payload.uang_diterima),
          kembalian,
        },
      ])
      .select()
      .single();

    if (trxError) throw trxError;

    // lanjut insert detail...

    // =========================
    // 2. Detail transaksi
    // =========================

    const detail = payload.barang.map((item) => ({
      transaksi_id: transaksi.id,
      barang_id: item.barang_id,
      qty: item.qty,
      // SIMPAN JENIS SATUAN
      jenis_satuan: item.jenis_satuan || "kecil",
      harga_saat_transaksi: item.harga_saat_transaksi,
      subtotal: item.subtotal,
      diskon_persen: item.diskon_persen,
      diskon_nominal: item.diskon_nominal,
    }));

    const { error: detailError } = await supabase
      .from("detail_transaksi")
      .insert(detail);

    if (detailError) throw detailError;

    // =========================
    // 3. Kurangi stok
    // =========================

    for (const item of payload.barang) {
      const { data: barang } = await supabase
        .from("barang")
        .select("stock")
        .eq("id", item.barang_id)
        .single();

      await supabase
        .from("barang")
        .update({
          stock: barang.stock - item.qty,
        })
        .eq("id", item.barang_id);
    }

    return transaksi;
  },

  async delete(id) {
    const { error } = await supabase.from("transaksi").delete().eq("id", id);

    if (error) throw error;
  },

  // =========================================
  // Update transaksi
  // =========================================
  async update(id, payload) {
    // =========================================
    // 1. Ambil transaksi lama beserta detailnya
    // =========================================
    const { data: transaksiLama, error: transaksiError } = await supabase
      .from("transaksi")
      .select(
        `
        *,
        detail_transaksi (
          id,
          barang_id,
          qty,
          harga_saat_transaksi,
          subtotal,
          diskon_persen,
          diskon_nominal
        )
      `,
      )
      .eq("id", id)
      .single();

    if (transaksiError) throw transaksiError;

    // =========================================
    // 2. Kembalikan stok transaksi lama
    // =========================================
    for (const item of transaksiLama.detail_transaksi) {
      const { data: barang, error: barangError } = await supabase
        .from("barang")
        .select("stock")
        .eq("id", item.barang_id)
        .single();

      if (barangError) throw barangError;

      const { error: updateStockError } = await supabase
        .from("barang")
        .update({
          stock: Number(barang.stock) + Number(item.qty),
        })
        .eq("id", item.barang_id);

      if (updateStockError) throw updateStockError;
    }

    // =========================================
    // 3. Hapus detail transaksi lama
    // =========================================
    const { error: deleteDetailError } = await supabase
      .from("detail_transaksi")
      .delete()
      .eq("transaksi_id", id);

    if (deleteDetailError) throw deleteDetailError;

    // =========================================
    // 4. Hitung total transaksi baru
    // =========================================
    const total_harga = payload.barang.reduce(
      (total, item) => total + Number(item.subtotal),
      0,
    );

    const uang_diterima = Number(payload.uang_diterima || 0);

    const kembalian = uang_diterima - total_harga;

    // =========================================
    // 5. Update transaksi
    // =========================================
    const { data: transaksi, error: updateTransaksiError } = await supabase
      .from("transaksi")
      .update({
        nama_pembeli: payload.nama_pembeli,
        total_harga,
        uang_diterima,
        kembalian,
      })
      .eq("id", id)
      .select()
      .single();

    if (updateTransaksiError) throw updateTransaksiError;

    // =========================================
    // 6. Insert detail transaksi yang baru
    // =========================================
    const detail = payload.barang.map((item) => ({
      transaksi_id: id,
      barang_id: item.barang_id,
      qty: Number(item.qty),
      // SIMPAN JENIS SATUAN
      jenis_satuan: item.jenis_satuan || "kecil",
      harga_saat_transaksi: Number(item.harga_saat_transaksi),
      subtotal: Number(item.subtotal),
      diskon_persen: Number(item.diskon_persen || 0),
      diskon_nominal: Number(item.diskon_nominal || 0),
    }));

    const { error: detailError } = await supabase
      .from("detail_transaksi")
      .insert(detail);

    if (detailError) throw detailError;

    // =========================================
    // 7. Kurangi stok berdasarkan barang baru
    // =========================================
    for (const item of payload.barang) {
      const { data: barang, error: barangError } = await supabase
        .from("barang")
        .select("stock")
        .eq("id", item.barang_id)
        .single();

      if (barangError) throw barangError;

      const stockBaru = Number(barang.stock) - Number(item.qty);

      if (stockBaru < 0) {
        throw new Error(`Stok ${item.nama_barang} tidak mencukupi.`);
      }

      const { error: updateStockError } = await supabase
        .from("barang")
        .update({
          stock: stockBaru,
        })
        .eq("id", item.barang_id);

      if (updateStockError) throw updateStockError;
    }

    return transaksi;
  },
};

export default transaksiService;

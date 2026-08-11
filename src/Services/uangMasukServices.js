import { supabase } from "../Lib/supabase";

const uangMasukService = {
  // =========================================
  // AMBIL UANG MASUK
  // =========================================

  async getUangMasuk() {
    // =========================================
    // TRANSAKSI
    // =========================================

    const { data: transaksi, error: transaksiError } = await supabase.from(
      "transaksi",
    ).select(`
        id,
        uang_diterima,
        created_at
      `);

    if (transaksiError) {
      throw transaksiError;
    }

    // =========================================
    // PEMBAYARAN UTANG
    // =========================================

    const { data: pembayaranUtang, error: pembayaranError } =
      await supabase.from("pembayaran_utang").select(`
        id,
        transaksi_id,
        nominal_pembayaran,
        created_at
      `);

    if (pembayaranError) {
      throw pembayaranError;
    }

    return {
      transaksi: transaksi || [],
      pembayaranUtang: pembayaranUtang || [],
    };
  },

  // =========================================
  // HITUNG UANG MASUK
  // =========================================

  async getRingkasanUangMasuk() {
    const data = await this.getUangMasuk();

    const transaksi = data.transaksi;

    const pembayaranUtang = data.pembayaranUtang;

    // =========================================
    // TRANSAKSI LANGSUNG
    // =========================================

    const transaksiLangsung = transaksi.map((item) => ({
      tanggal: new Date(item.created_at),

      nominal: Number(item.uang_diterima) || 0,
    }));

    // =========================================
    // PEMBAYARAN UTANG
    // =========================================

    const pembayaran = pembayaranUtang.map((item) => ({
      tanggal: new Date(item.created_at),

      nominal: Number(item.nominal_pembayaran) || 0,
    }));

    // =========================================
    // GABUNGKAN
    // =========================================

    const semuaUangMasuk = [...transaksiLangsung, ...pembayaran];

    // =========================================
    // TANGGAL SEKARANG
    // =========================================

    const sekarang = new Date();

    // =========================================
    // AWAL HARI INI
    // =========================================

    const awalHari = new Date(sekarang);

    awalHari.setHours(0, 0, 0, 0);

    // =========================================
    // AWAL 3 HARI
    // =========================================

    const awal3Hari = new Date(awalHari);

    awal3Hari.setDate(awal3Hari.getDate() - 2);

    // =========================================
    // AWAL MINGGU
    // SENIN
    // =========================================

    const awalMinggu = new Date(awalHari);

    const hari = awalMinggu.getDay();

    const selisihSenin = hari === 0 ? 6 : hari - 1;

    awalMinggu.setDate(awalMinggu.getDate() - selisihSenin);

    // =========================================
    // AWAL BULAN
    // =========================================

    const awalBulan = new Date(sekarang.getFullYear(), sekarang.getMonth(), 1);

    awalBulan.setHours(0, 0, 0, 0);

    // =========================================
    // FUNGSI TOTAL
    // =========================================

    const hitungTotal = (tanggalAwal) => {
      return semuaUangMasuk.reduce((total, item) => {
        if (item.tanggal >= tanggalAwal) {
          return total + item.nominal;
        }

        return total;
      }, 0);
    };

    return {
      hariIni: hitungTotal(awalHari),

      tigaHari: hitungTotal(awal3Hari),

      mingguIni: hitungTotal(awalMinggu),

      bulanIni: hitungTotal(awalBulan),
    };
  },
};

export default uangMasukService;

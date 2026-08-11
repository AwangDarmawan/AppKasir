
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import Utang from "../Components/Utang/Utang";
import BayarUtangModal from "../Components/Utang/BayarUtangModal";

import utangService from "../Services/utangServices";
import SideNav from "../Components/Bar/SideNav";

export default function UtangPages() {
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);

  const [selectedData, setSelectedData] =
    useState(null);

  // RIWAYAT PEMBAYARAN
  const [riwayat, setRiwayat] = useState([]);

  // =========================================
  // FETCH DATA UTANG
  // =========================================

  const fetchUtang = async () => {
    try {
      setLoading(true);

      const result =
        await utangService.getUtang();

      setData(result);
    } catch (error) {
      console.error(
        "Error fetch utang:",
        error
      );

      toast.error(
        error.message ||
          "Gagal mengambil data utang."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // FETCH SAAT PAGE DIBUKA
  // =========================================

  useEffect(() => {
    fetchUtang();
  }, []);

  // =========================================
  // BUKA MODAL BAYAR
  // =========================================

  const handleOpenBayarUtang = async (item) => {
    try {
      setSelectedData(item);
      setRiwayat([]);
      setModalOpen(true);

      // Ambil riwayat berdasarkan transaksi
      const result =
        await utangService.getRiwayatPembayaran(
          item.id
        );

      setRiwayat(result);
    } catch (error) {
      console.error(
        "Error fetch riwayat:",
        error
      );

      toast.error(
        error.message ||
          "Gagal mengambil riwayat pembayaran."
      );
    }
  };

  // =========================================
  // TUTUP MODAL
  // =========================================

  const handleCloseModal = () => {
    if (loading) return;

    setModalOpen(false);
    setSelectedData(null);
    setRiwayat([]);
  };

  // =========================================
  // BAYAR UTANG
  // =========================================

  const handleBayarUtang = async ({
    id,
    nominalPembayaran,
  }) => {
    try {
      setLoading(true);

      await utangService.bayarUtang(
        id,
        nominalPembayaran
      );

      toast.success(
        "Pembayaran utang berhasil disimpan."
      );

      setModalOpen(false);
      setSelectedData(null);
      setRiwayat([]);

      // Fetch ulang data utang
      await fetchUtang();

    } catch (error) {
      console.error(
        "Error bayar utang:",
        error
      );

      toast.error(
        error.message ||
          "Gagal menyimpan pembayaran."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SideNav>

        <Utang
          data={data}
          loading={loading}
          onBayarUtang={
            handleOpenBayarUtang
          }
        />

        <BayarUtangModal
          open={modalOpen}
          onClose={handleCloseModal}
          data={selectedData}
          riwayat={riwayat}
          onSubmit={handleBayarUtang}
          loading={loading}
        />

      </SideNav>
    </>
  );
}
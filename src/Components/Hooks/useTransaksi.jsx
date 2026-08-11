import { useEffect, useState } from "react";
import transaksiService from "../../Services/transaksiService";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

export default function useTransaksi() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openCreate, setOpenCreate] = useState(false);

  const fetchTransaksi = async () => {
    try {
      setLoading(true);

      const result = await transaksiService.getAll();

      setData(result);
    } catch (error) {
      console.error("Gagal mengambil data transaksi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransaksi();
  }, []);


const handleOpenCreate = () => {
  setOpenCreate(true);
};

const handleCloseCreate = () => {
  setOpenCreate(false);
};

const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Hapus Data?",
    text: "Data yang sudah dihapus tidak dapat dikembalikan.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    reverseButtons: true,
    width: 420,
    allowOutsideClick: false,
  });

  if (!result.isConfirmed) return;

  try {
    await transaksiService.delete(id);

    toast.success("Transaksi berhasil dihapus");

    await fetchTransaksi();
  } catch (err) {
    console.error(err);

    toast.error(err.message || "Gagal menghapus transaksi");
  }
};

  return {
    data,
    loading, 
    refresh: fetchTransaksi,
    openCreate,

  handleOpenCreate,

 
  handleCloseCreate,


 handleDelete,
  };
}
import SideNav from "../Components/Bar/SideNav";
import Barang from "../Components/Barang/Barang";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import barangService from "../Services/barangService";
import Swal from "sweetalert2";




export default function BarangPages() {
  const [barang, setBarang] = useState([]);
const [loading, setLoading] = useState(true);
const [saving, setSaving] = useState(false);
const [openModal, setOpenModal] = useState(false);
const [selectedBarang, setSelectedBarang] = useState(null);
const getBarang = async () => {
  try {
    setLoading(true);

    const data = await barangService.getAll();

    setBarang(data);
  } catch (err) {
    console.log(err);
    toast.error(err.message);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  getBarang();
}, []);

const handleCreate = async (payload) => {
  try {
    setSaving(true);

    await barangService.create(payload);
 setOpenModal(false);
    setSelectedBarang(null);

    toast.success("Barang berhasil ditambahkan");

    // setOpenModal(false);

    await getBarang();

  } catch (err) {
    console.log(err);

    toast.error(err.message);
  } finally {
    setSaving(false);
  }
};
const handleUpdate = async (payload) => {
  try {
    setSaving(true);

    await barangService.update(selectedBarang.id, payload);

    // tutup modal dulu
    setOpenModal(false);
    setSelectedBarang(null);

    toast.success("Barang berhasil diupdate");

    // baru refresh data
    await getBarang();

  } catch (err) {
    toast.error(err.message);
  } finally {
    setSaving(false);
  }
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
    await barangService.delete(id);

    toast.success("Barang berhasil dihapus");

    await getBarang();
  } catch (err) {
    toast.error(err.message);
  }
};
// const handleUpdate = async (payload) => {
//   try {
//     setSaving(true);

//     await barangService.update(selectedBarang.id, payload);

//     await getBarang();

//     setOpenModal(false);
//     setSelectedBarang(null);

//     toast.success("Barang berhasil diupdate");
//   } catch (err) {
//     toast.error(err.message);
//   } finally {
//     setSaving(false);
//   }
// };
  return (
    <>
    <SideNav>
     <Barang
      data={barang}
      loading={loading}
      openModal={openModal}
    setOpenModal={setOpenModal}
     handleDelete={handleDelete}
    handleCreate={handleCreate}
    saving={saving}
    handleUpdate={handleUpdate}
  selectedBarang={selectedBarang}
  setSelectedBarang={setSelectedBarang}
    />
    </SideNav>
    </>
  );
}
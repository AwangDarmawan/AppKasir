import { useEffect, useState } from "react";
import SideNav from "../Components/Bar/SideNav";
import RakBarang from "../Components/Rak/RakBarang";
import rakService from "../Services/rakService";

import { toast } from "react-toastify";
import Swal from "sweetalert2";


export default function RakPages() {
  const [rakBarang, setRakBarang] = useState([]);
const [loading, setLoading] = useState(true);
const [openModal, setOpenModal] = useState(false);
const [saving, setSaving] =useState(false);
const [editId, setEditId] = useState(null);
const [editKodeRak, setEditKodeRak] = useState("");
const [editLokasi, setEditLokasi] = useState("");
const [keyword, setKeyword] = useState("");
const getRakBarang = async () => {
  try {
    setLoading(true);

    const data = await rakService.getAll();

    setRakBarang(data);
  } catch (err) {
    console.log(err);
    toast.error(err.message);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  getRakBarang();
}, []);

const handleCreate = async (payload) => {
  try {
    setSaving(true);

    await rakService.create(payload);

    toast.success("Rak berhasil ditambahkan");

    setOpenModal(false);

    await getRakBarang(); // wajib

  } catch (err) {
    toast.error(err.message);
  } finally {
    setSaving(false);
  }
};
const handleEdit = (item) => {
  setEditId(item.id);
  setEditKodeRak(item.kode_rak);
  setEditLokasi(item.lokasi);
};
const handleCancelEdit = () => {
  setEditId(null);
  setEditKodeRak("");
  setEditLokasi("");
};
const handleUpdate = async (id) => {
  if (!editKodeRak.trim() || !editLokasi.trim()) {
    toast.warning("Semua field wajib diisi");
    return;
  }

  try {
    setSaving(true);

    await rakService.update(id, {
      kode_rak: editKodeRak,
      lokasi: editLokasi,
    });

    toast.success("Rak berhasil diubah");

    handleCancelEdit();

    await getRakBarang();
  } catch (err) {
    toast.error(err.message);
  } finally {
    setSaving(false);
  }
};
// const handleDelete = async (id) => {
//   const result = await Swal.fire({
//     title: "Hapus Rak?",
//     text: "Data yang sudah dihapus tidak dapat dikembalikan.",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonText: "Ya, Hapus",
//     cancelButtonText: "Batal",
//     confirmButtonColor: "#dc2626",
//     cancelButtonColor: "#6b7280",
//     reverseButtons: true,
//     width: 420,
//   });

//   if (!result.isConfirmed) return;

//   try {
//     await rakService.delete(id);

//     toast.success("Rak berhasil dihapus");

//     await getRakBarang();
//   } catch (err) {
//     toast.error(err.message);
//   }
// };
const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Hapus Rak?",
    text: "Data yang sudah dihapus tidak dapat dikembalikan.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, Hapus",
    cancelButtonText: "Batal",
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    reverseButtons: true,
    width: 420,
  });

  if (!result.isConfirmed) return;

  try {
    await rakService.delete(id);

    // Langsung hapus dari state
    setRakBarang((prev) =>
      prev.filter((item) => item.id !== id)
    );

    toast.success("Rak berhasil dihapus");
  } catch (err) {
    toast.error("Ada Isi barang tidak bisa di hapus");
  }
};
const filteredData = rakBarang.filter(
  (item) =>
    item.kode_rak
      .toLowerCase()
      .includes(keyword.toLowerCase()) ||
    item.lokasi
      .toLowerCase()
      .includes(keyword.toLowerCase())
);

  return (
    
    <SideNav>
      <RakBarang
      //  data={rakBarang}
      data={filteredData}
  loading={loading}
   openModal={openModal}
    setOpenModal={setOpenModal}

    handleCreate={handleCreate}
    saving={saving}
    editId={editId}
  editKodeRak={editKodeRak}
  editLokasi={editLokasi}

  setEditKodeRak={setEditKodeRak}
  setEditLokasi={setEditLokasi}

  handleEdit={handleEdit}
  handleCancelEdit={handleCancelEdit}
  handleUpdate={handleUpdate}
   handleDelete={handleDelete}
 
  keyword={keyword}
  setKeyword={setKeyword}/>
    </SideNav>
  );
}
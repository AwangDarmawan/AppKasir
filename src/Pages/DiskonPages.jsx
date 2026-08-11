import { useEffect, useState } from "react";
import SideNav from "../Components/Bar/SideNav";
import DiskonBarang from "../Components/Diskon/DiskonBarang";
import diskonService from "../Services/diskonService";
import { toast } from "react-toastify";
import Swal from "sweetalert2";







export default function DiskonPages() {
    const [diskonBarang, setDiskonBarang] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [selectedDiskon, setSelectedDiskon] = useState(null);

  const getDiskonBarang = async () => {
    try {
      setLoading(true);
            console.log("Diskon fetching...");
      const data = await diskonService.getAll();
        console.log(data);
      setDiskonBarang(data);
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  console.log("useEffect jalan");
  getDiskonBarang();
}, []);

const handleCreate = async (form) => {
  try {
    setSaving(true);

    await diskonService.create(form);

    await getDiskonBarang();

    toast.success("Diskon berhasil ditambahkan");

    setOpenModal(false); // <-- Tutup modal setelah berhasil
  } catch (err) {
    toast.error(err.message);
  } finally {
    setSaving(false);
  }
};

const handleUpdate = async (form) => {
  try {
    setSaving(true);

    await diskonService.update(
      selectedDiskon.id,
      form
    );

    await getDiskonBarang();

    toast.success("Diskon berhasil diperbarui");

    setOpenModal(false);
    setSelectedDiskon(null);
  } catch (err) {
    toast.error(err.message);
  } finally {
    setSaving(false);
  }
};
const handleDelete = async (id) => {
 const result = await Swal.fire({
         title: "Hapus Diskon Barang?",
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
    setSaving(true);

    await diskonService.delete(id);

    await getDiskonBarang();

    toast.success("Diskon berhasil dihapus");
  } catch (err) {
    toast.error(err.message);
  } finally {
    setSaving(false);
  }
};

  return (
    <SideNav>
      <DiskonBarang
       data={diskonBarang}
  loading={loading}
   saving={saving}
  handleCreate={handleCreate}
   openModal={openModal}
    setOpenModal={setOpenModal}
     selectedDiskon={selectedDiskon}
  setSelectedDiskon={setSelectedDiskon}
   handleUpdate={handleUpdate}
     handleDelete={handleDelete}
    />
    </SideNav>
  );
}
// import { useEffect, useState } from "react";
// import SideNav from "../Components/Bar/SideNav";
// import JenisBarang from "../Components/Jenis Barang/JenisBarang";
// import jenisService from "../Services/jenisService";
// import { toast } from "react-toastify";
// import Swal from "sweetalert2";



// export default function JenisBarangPages() {
//    const [jenisBarang, setJenisBarang] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [openModal, setOpenModal] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [editId, setEditId] = useState(null);
// const [editValue, setEditValue] = useState("");
//   useEffect(() => {
//     getJenisBarang();
//   }, []);

//   const getJenisBarang = async () => {
//     try {
//       setLoading(true);

//       const data =
//         await jenisService.getAll();

//       setJenisBarang(data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };
//    // ============================
//   // CREATE
//   // ============================

//   const handleCreate = async (payload) => {
//     try {
//       setSaving(true);

//       await jenisService.create(payload);

//       toast.success("Jenis barang berhasil ditambahkan");

//       setOpenModal(false);

//       await getJenisBarang();
//     } catch (err) {
//       console.log(err);

//       toast.error(err.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//  // ============================
//   // Update
//   // ============================
//   const handleEdit = (item) => {
//   setEditId(item.id);
//   setEditValue(item.nama_jenis);
// };

// const handleCancelEdit = () => {
//   setEditId(null);
//   setEditValue("");
// };

// const handleUpdate = async (id) => {
//   try {
//     setSaving(true);

//     await jenisService.update(id, {
//       nama_jenis: editValue,
//     });

//     toast.success("Data berhasil diubah");

//     handleCancelEdit();

//     await getJenisBarang();
//   } catch (err) {
//     toast.error(err.message);
//   } finally {
//     setSaving(false);
//   }
// };

//    // ============================
//   // Delete
//   // ============================
//   const handleDelete = async (id) => {
//  const result = await Swal.fire({
//     title: "Hapus Data?",
//     text: "Data yang sudah dihapus tidak dapat dikembalikan.",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonText: "Ya, Hapus",
//     cancelButtonText: "Batal",
//     confirmButtonColor: "#dc2626",
//     cancelButtonColor: "#6b7280",
//     reverseButtons: true,
//     width: 420,
//     allowOutsideClick: false,
//   });

//     if (!result.isConfirmed) return;
//   // if (!confirmDelete) return;

//   try {
//     await jenisService.delete(id);

//     toast.success("Jenis barang berhasil dihapus");

//     await getJenisBarang();
//   } catch (err) {
//     console.log(err);
//     toast.error(err.message);
//   }
// };
//   return (
//     <SideNav>
//       <JenisBarang
//       data={jenisBarang}
//       loading={loading}
//       refresh={getJenisBarang}
//         openModal={openModal}
//   setOpenModal={setOpenModal}
//   handleCreate={handleCreate}
//    saving={saving}

//   editId={editId}
//   editValue={editValue}
//   setEditValue={setEditValue}
//   handleEdit={handleEdit}
//   handleCancelEdit={handleCancelEdit}
//   handleUpdate={handleUpdate}
   
//     handleDelete={handleDelete}/>
//     </SideNav>
//   );
// }
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import SideNav from "../Components/Bar/SideNav";
import JenisBarang from "../Components/Jenis Barang/JenisBarang";
import jenisService from "../Services/jenisService";

export default function JenisBarangPages() {
  const [jenisBarang, setJenisBarang] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);

  const [saving, setSaving] = useState(false);

  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [keyword, setKeyword] = useState("");

// filter search
  const filteredData = jenisBarang.filter((item) =>
  item.nama_jenis
    .toLowerCase()
    .includes(keyword.toLowerCase())
);

  useEffect(() => {
    getJenisBarang();
  }, []);

  // ==========================
  // GET
  // ==========================

  const getJenisBarang = async () => {
    try {
      setLoading(true);

      const data = await jenisService.getAll();

      setJenisBarang(data);
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // CREATE
  // ==========================

  const handleCreate = async (payload) => {
    try {
      setSaving(true);

      await jenisService.create(payload);

      toast.success("Jenis barang berhasil ditambahkan");

      setOpenModal(false);

      await getJenisBarang();
    } catch (err) {
      console.log(err);

      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ==========================
  // EDIT
  // ==========================

  const handleEdit = (item) => {
    setEditId(item.id);
    setEditValue(item.nama_jenis);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditValue("");
  };

  // ==========================
  // UPDATE
  // ==========================

  const handleUpdate = async (id) => {
    if (!editValue.trim()) {
      toast.warning("Nama jenis barang wajib diisi");
      return;
    }

    try {
      setSaving(true);

      await jenisService.update(id, {
        nama_jenis: editValue,
      });

      toast.success("Jenis barang berhasil diubah");

      handleCancelEdit();

      await getJenisBarang();
    } catch (err) {
      console.log(err);

      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ==========================
  // DELETE
  // ==========================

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
      await jenisService.delete(id);

      toast.success("Jenis barang berhasil dihapus");

      await getJenisBarang();
    } catch (err) {
      console.log(err);

      toast.error(err.message);
    }
  };

  // ==========================
  // EDIT PROPS
  // ==========================

  // const edit = {
  //   editId,
  //   editValue,
  //   saving,
  //   setEditValue,
  //   handleEdit,
  //   handleCancelEdit,
  //   handleUpdate,
  // };

  return (
    <SideNav>
      <JenisBarang
        // data={jenisBarang}
         data={filteredData}
  keyword={keyword}
  setKeyword={setKeyword}
        loading={loading}
        openModal={openModal}
        setOpenModal={setOpenModal}
        handleCreate={handleCreate}
        handleDelete={handleDelete}
        saving={saving}
         editId={editId}
  editValue={editValue}
  setEditValue={setEditValue}
  handleEdit={handleEdit}
  handleCancelEdit={handleCancelEdit}
  handleUpdate={handleUpdate}
 
      />
    </SideNav>
  );
}
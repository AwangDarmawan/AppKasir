import SideNav from "../Components/Bar/SideNav";
import DetailTransaksi from "../Components/Detail Transaksi/DetailTransaksi";
import { useEffect, useState } from "react";
import transaksiService from "../Services/transaksiService";
import useTransaksi from "../Components/Hooks/useTransaksi";
import useBarang from "../Components/Hooks/useBarang";
import { toast } from "react-toastify";






export default function DetailTransaksiPages() {
  
  const {
    data,
    loading,
    refresh,

  openCreate,

  handleOpenCreate,

  handleCloseCreate,

  
   handleDelete,
  } = useTransaksi();
  const {
  barang,
  loadingBarang,
  fetchBarang,
} = useBarang();
const [editData, setEditData] = useState(null);

  const handleOpenCreateTransaksi = () => {
    setEditData(null);
    handleOpenCreate();
  };
const handleOpenEdit = (transaksi) => {
    setEditData(transaksi);
    handleOpenCreate();
  };
    const handleCloseModal = () => {
    setEditData(null);
    handleCloseCreate();
  };

const handleSubmitTransaksi = async (form) => {
  try {
    if (editData) {
      await transaksiService.update(
        editData.id,
        form
      );

      toast.success(
        "Transaksi berhasil diperbarui"
      );
    } else {
      await transaksiService.create(form);

      toast.success(
        "Transaksi berhasil dibuat"
      );
    }

    handleCloseModal();

    await refresh();
    await fetchBarang();

  } catch (err) {
    console.error(err);
    toast.error(
      err.message || "Gagal menyimpan transaksi"
    );
  }
};
  return (
    <SideNav>
            <DetailTransaksi
        data={data}
        barang={barang}
        loading={loading}
        loadingBarang={loadingBarang}

        refresh={refresh}

        openCreate={openCreate}

        editData={editData}

        handleOpenCreate={
          handleOpenCreateTransaksi
        }

        handleOpenEdit={
          handleOpenEdit
        }

        handleCloseCreate={
          handleCloseModal
        }

        handleSubmitTransaksi={
          handleSubmitTransaksi
        }

        handleDelete={
          handleDelete
        }
      />

      {/* <DetailTransaksi   
      data={data}
       barang={barang}
        loading={loading}
        refresh={refresh} 
        openCreate={openCreate}

  handleOpenCreate={handleOpenCreate}

  handleCloseCreate={handleCloseCreate}

  handleCreate={handleCreate}
    handleUpdate={handleUpdate}
   handleDelete={handleDelete}/> */}
    </SideNav>
  );
}
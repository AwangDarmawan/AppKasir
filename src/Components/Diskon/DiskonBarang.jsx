import {
  Search,
  Plus,
  Pencil,
  Trash2,
  BadgePercent,
  SearchX,
} from "lucide-react";
import TambahDiskon from "./TambahDiskon";
import useBarang from "../Hooks/useBarang";
import { useState } from "react";

export default function DiskonBarang({
    data,
  loading,
 saving,
  openModal,
    setOpenModal,
     selectedDiskon,
  setSelectedDiskon,
  handleCreate,
handleUpdate,
  handleDelete,}) {
    const [keyword, setKeyword] = useState("");
    const { barang, loadingBarang } = useBarang();

    const filteredData = data.filter((item) => {
  const keywordLower = keyword.toLowerCase();

  return (
    item.barang?.nama_barang
      ?.toLowerCase()
      .includes(keywordLower) ||

    item.barang?.jenis_barang?.nama_jenis
      ?.toLowerCase()
      .includes(keywordLower) ||

    item.minimal_qty
      .toString()
      .includes(keywordLower) ||

    item.diskon
      .toString()
      .includes(keywordLower)
  );
});
    const handleEdit = (item) => {
  setSelectedDiskon(item);
  setOpenModal(true);
};

    if (loading) {
  return (
    <div className="flex justify-center py-10">
      Loading...
    </div>
  );
}
  return (
    <>
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">

        <div className="space-y-3">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Diskon Barang
            </h1>

            <p className="text-gray-500">
              Kelola aturan diskon berdasarkan jumlah pembelian.
            </p>
          </div>

          <div
            className="
            inline-flex
            items-center
            gap-2
            bg-indigo-50
            border
            border-indigo-200
            rounded-xl
            px-4
            py-2
            w-fit
            "
          >
            <BadgePercent
              size={18}
              className="text-indigo-600"
            />

            <span className="text-sm text-gray-600">
              Total Diskon
            </span>

            <span
              className="
              bg-indigo-600
              text-white
              rounded-full
              px-2
              py-0.5
              text-xs
              font-bold
              "
            >
             {filteredData.length}
            </span>

          </div>

        </div>

        <button
        onClick={() => setOpenModal(true)}
          className="
          flex
          items-center
          gap-2
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-5
          py-3
          rounded-xl
          font-semibold
          duration-300
          w-fit
          "
        >
          <Plus size={20}/>
          Tambah Diskon
        </button>

      </div>

      {/* Search */}
      <div className="relative">

        <Search
          size={20}
          className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-gray-400
          "
        />

        <input
          type="text"
          placeholder="Cari Barang..."
           onChange={(e) => setKeyword(e.target.value)}
          className="
          w-full max-w-md
          bg-white
          border
          border-gray-300
          rounded-xl
          pl-12
          pr-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-indigo-500
          "
        />

      </div>

      {/* Desktop */}
      <div
        className="
        hidden
        lg:block
        bg-white
        rounded-2xl
        shadow-md
        overflow-auto
        "
      >

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>
                <th className="px-6 py-4 text-left">
                Jenis
              </th>
              <th className="px-6 py-4 text-left">
                Barang
              </th>

              <th className="px-6 py-4 text-center">
                Minimal Qty
              </th>

              <th className="px-6 py-4 text-center">
                Diskon
              </th>

              <th className="px-6 py-4 text-center">
                Aksi
              </th>

            </tr>

          </thead>

          <tbody>

             {filteredData.length > 0 ? (
    filteredData.map((item) => (
      <tr
        key={item.id}
        className="border-b hover:bg-gray-50"
      >
        <td className="px-6 py-4">
          {item.barang?.jenis_barang?.nama_jenis}
        </td>

        <td className="px-6 py-4">
          {item.barang?.nama_barang}
        </td>

        <td className="px-6 py-4 text-center">
          {item.minimal_qty}
        </td>

        <td className="px-6 py-4 text-center">
          <span
            className="
              px-3
              py-1
              rounded-full
              bg-green-100
              text-green-700
              font-semibold
            "
          >
            {item.diskon}%
          </span>
        </td>

        <td className="px-6 py-4">
          <div className="flex justify-center gap-2">
            <button
              onClick={() => handleEdit(item)}
              className="
                w-10
                h-10
                rounded-lg
                bg-yellow-500
                text-white
                flex
                justify-center
                items-center
              "
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() => handleDelete(item.id)}
              className="
                w-10
                h-10
                rounded-lg
                bg-red-500
                text-white
                flex
                justify-center
                items-center
              "
            >
              <Trash2 size={18} />
            </button>
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={5} className="py-12">
        <div className="flex flex-col items-center justify-center">
          <SearchX
            size={60}
            className="text-gray-300"
          />

          <h3 className="mt-4 text-lg font-semibold text-gray-700">
            Data tidak ditemukan
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Tidak ada data diskon yang sesuai dengan pencarian.
          </p>
        </div>
      </td>
    </tr>
  )}

          </tbody>

        </table>

      </div>

      {/* Mobile */}
      <div className="space-y-4 lg:hidden">

        {filteredData.length > 0 ? (
    filteredData.map((item) => (
      <div
        key={item.id}
        className="
          bg-white
          rounded-2xl
          shadow
          border
          border-gray-200
          overflow-hidden
        "
      >
        <div
          className="
            bg-indigo-600
            text-white
            p-4
            flex
            justify-between
          "
        >
          <div>
            <p className="text-xs opacity-80">
              {item.barang?.jenis_barang?.nama_jenis}
            </p>

            <h2 className="font-bold text-lg">
              {item.barang?.nama_barang}
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleEdit(item)}
              className="
                w-9
                h-9
                rounded-lg
                bg-yellow-500
                flex
                justify-center
                items-center
              "
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() => handleDelete(item.id)}
              className="
                w-9
                h-9
                rounded-lg
                bg-red-500
                flex
                justify-center
                items-center
              "
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">
              Minimal Qty :
            </span>

            <span className="font-semibold">
              {item.minimal_qty}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">
              Diskon
            </span>

            <span
              className="
                bg-green-100
                text-green-700
                px-3
                py-1
                rounded-full
                font-semibold
              "
            >
              {item.diskon}%
            </span>
          </div>
        </div>
      </div>
    ))
  ) : (
    <div
      className="
        bg-white
        rounded-2xl
        border
        shadow
        p-10
        flex
        flex-col
        items-center
        justify-center
        text-center
      "
    >
      <SearchX
        size={60}
        className="text-gray-300"
      />

      <h3 className="mt-4 text-lg font-semibold text-gray-700">
        Tidak ada data 
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        Tidak ada data diskon yang sesuai dengan pencarian.
      </p>
    </div>
  )}

      </div>

    </div>
    {/* <TambahDiskon
  open={openModal}
  onClose={() => {
    setOpenModal(false);
  }}
  onSubmit={handleCreate}
  loading={saving}
  barang={barang}
/> */}
<TambahDiskon
  open={openModal}

  onClose={() => {
    setOpenModal(false);
    setSelectedDiskon(null);
  }}
  
  data={selectedDiskon}
  onSubmit={
    selectedDiskon
      ? handleUpdate
      : handleCreate
  }
  loading={saving}
  barang={barang}
  diskonBarang={data}
/>
    </>
  );
}
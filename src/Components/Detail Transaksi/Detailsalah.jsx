

import {
  Search,
  ReceiptText,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";
import ModalCreateTransaksi from "./ModalCreateTarnsaksi";
import { useState } from "react";
import PreviewStruk from "../Hooks/PreviewStruk";


export default function DetailTransaksi({
  // data = [],
  // barang = [],
  // loading,
  // refresh,
  
  // openCreate,

  // handleOpenCreate,

  // handleCloseCreate,

  // handleCreate,
  //  handleDelete ,
   data,
  barang,
  loading,
  loadingBarang,
  refresh,
  openCreate,
  editData,
  handleOpenCreate,
  handleOpenEdit,
  handleCloseCreate,
  handleSubmitTransaksi,
  handleDelete,
}) {
  const [previewStruk, setPreviewStruk] = useState(null);
  return (
    <>
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div className="space-y-3">

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              Detail Transaksi
            </h1>

            <p className="text-gray-500">
              Riwayat transaksi pembelian barang.
            </p>

          </div>

          <div
            className="
            inline-flex
            items-center
            gap-2
            bg-sky-50
            border
            border-sky-200
            rounded-xl
            px-4
            py-2
            "
          >

            <ReceiptText
              size={18}
              className="text-sky-600"
            />

            <span className="text-sm text-gray-600">
              Total
            </span>

            <span
              className="
              bg-sky-600
              text-white
              rounded-full
              px-2
              py-1
              text-xs
              font-bold
              "
            >
              {data.length}
            </span>

          </div>
          
  <button
   onClick={handleOpenCreate}
    className="
    flex
    items-center
    gap-2

    bg-indigo-600

    hover:bg-indigo-700

    text-white

    rounded-xl

    px-5

    py-3

    font-semibold

    duration-300
    "
  >
    <Plus size={20}/>
    Tambah Transaksi
  </button>

        </div>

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
          placeholder="Cari Nama Pembeli..."
          className="
          w-full
          bg-white
          rounded-xl
          border
          border-gray-300
          pl-12
          pr-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-indigo-500
          "
        />

      </div>

      {/* Loading */}

      {loading && (

        <div className="bg-white rounded-2xl shadow-md p-10 text-center">

          <p className="text-gray-500">
            Memuat data transaksi...
          </p>

        </div>

      )}

      {/* Card */}

      {!loading && (

        <div className="space-y-6">

          {data.map((trx) => (

            <div
              key={trx.id}
              className="
              bg-white
              rounded-2xl
              shadow-md
              border
              border-gray-200
              overflow-hidden
              "
            >

              {/* Header Card */}

              <div
                className="
                bg-indigo-600
                text-white
                p-5
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-4
                "
              >

                <div>

                  <p className="text-sm opacity-80">
                    {trx.kode_transaksi}
                  </p>

                  <h2 className="text-2xl font-bold">
                    {trx.nama_pembeli}
                  </h2>

     <p className="text-sm opacity-80 mt-1">
  {new Date(trx.created_at).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })}{" "} 
  {new Date(trx.created_at).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  })}
</p>

                </div>

                <div className="flex gap-2">

                  <button
                  onClick={() => handleOpenEdit(trx)}
                    className="
                    w-10
                    h-10
                    rounded-lg
                    bg-yellow-500
                    hover:bg-yellow-600
                    flex
                    items-center
                    justify-center
                    "
                  >

                    <Pencil size={18} />

                  </button>

                  <button
                   onClick={() => handleDelete(trx.id)}
                    className="
                    w-10
                    h-10
                    rounded-lg
                    bg-red-500
                    hover:bg-red-600
                    flex
                    items-center
                    justify-center
                    "
                  >

                    <Trash2 size={18} />

                  </button>

                </div>

              </div>

              {/* Body */}

              <div className="p-5 space-y-5">
                {/* List Detail Barang */}

{trx.detail_transaksi?.length > 0 ? (

  <div className="space-y-4">

    {trx.detail_transaksi.map((item) => (

      <div
        key={item.id}
        className="
        border
        border-gray-200
        rounded-xl
        p-5
        hover:border-indigo-300
        duration-300
        "
      >

        {/* Header Barang */}

        <div
          className="
          flex
          flex-col
          md:flex-row
          md:justify-between
          gap-4
          "
        >

          <div>

            <h3 className="text-lg font-bold text-gray-800">
              {item.barang?.nama_barang}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Qty {item.qty} × Rp{" "}
              {item.harga_saat_transaksi.toLocaleString("id-ID")}
            </p>

          </div>

          <div className="text-left md:text-right">

            {item.diskon_persen > 0 ? (

              <span
                className="
                inline-block
                px-3
                py-1
                rounded-full
                bg-red-100
                text-red-600
                text-xs
                font-semibold
                "
              >
                Diskon {item.diskon_persen}%
              </span>

            ) : (

              <span
                className="
                inline-block
                px-3
                py-1
                rounded-full
                bg-gray-100
                text-gray-500
                text-xs
                "
              >
                Tidak Ada Diskon
              </span>

            )}

          </div>

        </div>

        {/* Detail */}

        <div
          className="
          mt-5
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-4
          "
        >

          <div>

            <p className="text-xs text-gray-500">
              Qty
            </p>

            <p className="font-bold">
              {item.qty}
            </p>

          </div>

          <div>

            <p className="text-xs text-gray-500">
              Harga
            </p>

            <p className="font-bold text-green-600">
              Rp{" "}
              {item.harga_saat_transaksi.toLocaleString("id-ID")}
            </p>

          </div>

          <div>

            <p className="text-xs text-gray-500">
              Diskon Nominal
            </p>

            <p className="font-bold text-red-600">
              Rp{" "}
              {item.diskon_nominal.toLocaleString("id-ID")}
            </p>

          </div>

          <div>

            <p className="text-xs text-gray-500">
              Subtotal
            </p>

            <p className="font-bold text-indigo-600">
              Rp{" "}
              {item.subtotal.toLocaleString("id-ID")}
            </p>

          </div>

        </div>

      </div>

    ))}

  </div>

) : (

  <div
    className="
    border
    border-dashed
    border-gray-300
    rounded-xl
    py-10
    text-center
    "
  >

    <p className="text-gray-500">
      Belum ada barang pada transaksi ini.
    </p>

  </div>

)}
{/* Ringkasan */}

<div
  className="
  mt-6
  border-t
  pt-6
  grid
  lg:grid-cols-2
  gap-6
  "
>

  {/* Ringkasan Belanja */}

  <div
    className="
    bg-gray-50
    rounded-xl
    p-5
    space-y-4
    "
  >

    {/* <h3 className="text-lg font-bold">
      Ringkasan Belanja
    </h3> */}

    {/* <div className="flex justify-between">

      <span className="text-gray-500">
        Total Item
      </span>

      <span className="font-semibold">

        {
          trx.detail_transaksi.reduce(
            (total, item) => total + item.qty,
            0
          )
        }

      </span>

    </div> */}

    {/* <div className="flex justify-between">

      <span className="text-gray-500">
        Total Diskon
      </span>

      <span className="font-semibold text-red-600">

        Rp{" "}

        {
          trx.detail_transaksi
            .reduce(
              (total, item) =>
                total + item.diskon_nominal,
              0
            )
            .toLocaleString("id-ID")
        }

      </span>

    </div>

    <div className="border-t pt-4 flex justify-between">

      <span className="font-semibold">
        Total Harga
      </span>

      <span className="text-2xl font-bold text-indigo-600">

        Rp{" "}

        {trx.total_harga.toLocaleString("id-ID")}

      </span>

    </div> */}

  </div>

  {/* Pembayaran */}

  <div
    className="
    bg-indigo-50
    rounded-xl
    p-5
    space-y-4
    "
  >

    <h3 className="text-lg font-bold">
      Informasi Pembayaran
    </h3>

    <div className="flex justify-between">

      <span className="text-gray-500">
        Uang Diterima
      </span>

      <span className="font-semibold text-green-600">

        Rp{" "}

        {trx.uang_diterima.toLocaleString("id-ID")}

      </span>

    </div>

    <div className="flex justify-between">

      <span className="text-gray-500">
        Kembalian
      </span>

      <span className="font-semibold text-blue-600">

        Rp{" "}

        {trx.kembalian.toLocaleString("id-ID")}

      </span>

    </div>

    <div className="flex justify-between items-center">

      <span className="text-gray-500">
        Status
      </span>

      <span
        className={`
        px-3
        py-1
        rounded-full
        text-xs
        font-bold
        ${
          trx.uang_diterima >= trx.total_harga
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-600"
        }
        `}
      >

        {trx.uang_diterima >= trx.total_harga
          ? "Lunas"
          : "Utang"}

      </span>

    </div>

    <button
      onClick={() => setPreviewStruk(trx)}
      className="
      w-full
      py-3
      rounded-xl
      bg-indigo-600
      hover:bg-indigo-700
      duration-300
      text-white
      font-semibold
      "
    >
      Cetak Struk
    </button>
{previewStruk && (
  <div
    className="
      fixed
      inset-0
      z-50
      bg-black/50
      flex
      items-center
      justify-center
      p-4
      overflow-y-auto
    "
  >
    <PreviewStruk
      trx={previewStruk}
      onClose={() => setPreviewStruk(null)}
    />
  </div>
)}
  </div>


</div>

              </div>

            </div>

          ))}

          {/* Empty State */}

          {data.length === 0 && (

            <div
              className="
              bg-white
              rounded-2xl
              shadow-md
              border
              border-dashed
              border-gray-300
              py-20
              px-8
              text-center
              "
            >

              <ReceiptText
                size={60}
                className="
                mx-auto
                text-gray-300
                "
              />

              <h2
                className="
                mt-6
                text-2xl
                font-bold
                text-gray-700
                "
              >
                Belum Ada Transaksi
              </h2>

              <p
                className="
                mt-2
                text-gray-500
                max-w-md
                mx-auto
                "
              >
                Setelah melakukan checkout,
                seluruh transaksi beserta detail
                barang akan tampil di halaman ini.
              </p>

            </div>

          )}

        </div>

      )}

    </div>
    <ModalCreateTransaksi
  open={openCreate}
  onClose={handleCloseCreate}
  onSubmit={handleSubmitTransaksi}
  loading={loading}
  barangList={barang}
  editData={editData}
/>
    {/* <ModalCreateTransaksi
  open={openCreate}
  onClose={handleCloseCreate}
  onSubmit={handleCreate}
  loading={loading}
  barangList={barang}
/> */}
</>
  );
}
              

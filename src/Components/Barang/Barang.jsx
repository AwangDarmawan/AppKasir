// import {
//   Search,
//   Plus,
//   Pencil,
//   Trash2,
//   Package,
// } from "lucide-react";
// import useMasterBarang from "../Hooks/useMasterBarang";
// import TambahBarang from "./TambahBarang";
// import { useState ,useMemo} from "react";


// function Barang({
//   data,
//   loading,
//   openModal,
//   setOpenModal,
//   handleCreate,
//   handleUpdate,
//   saving,selectedBarang,setSelectedBarang,
//    handleDelete
// }) {
//   const { jenisBarang, rakBarang } = useMasterBarang();
//   const handleEdit = (item) => {
//   setSelectedBarang(item);
//   setOpenModal(true);
// };

// const [search, setSearch] = useState("");
// const [filterJenis, setFilterJenis] = useState("");

// const filteredBarang = useMemo(() => {
//   return data.filter((item) => {
//     const cocokSearch =
//       item.nama_barang
//         .toLowerCase()
//         .includes(search.toLowerCase());

//     const cocokJenis =
//       filterJenis === "" ||
//       item.jenis_barang?.id === Number(filterJenis);

//     return cocokSearch && cocokJenis;
//   });
// }, [data, search, filterJenis]);

//   return (
//     <>
//     <div className="space-y-6">
// <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

//   <div className="flex flex-col gap-3">

//     <div>
//       <h1 className="text-3xl font-bold text-gray-800">
//         Barang
//       </h1>

//       <p className="text-gray-500 mt-1">
//         Kelola data barang.
//       </p>
//     </div>

//     <div
//       className="
//       inline-flex
//       items-center
//       gap-2
//       w-fit

//       bg-green-50

//       border
//       border-green-200

//       rounded-xl

//       px-4
//       py-2
//       "
//     >
//       <Package
//         size={18}
//         className="text-green-600"
//       />

//       <span className="text-sm text-gray-600">
//         Total
//       </span>

//       <span
//         className="
//         bg-green-600
//         text-white

//         rounded-full

//         px-2

//         py-0.5

//         text-xs

//         font-bold
//         "
//       >
//         {filteredBarang.length}
//       </span>
//     </div>

//   </div>

//   <button
//   //  onClick={() => setOpenModal(true)}
//     onClick={() => {
//     setSelectedBarang(null);
//     setOpenModal(true);
//   }}
//     className="
//     flex
//     items-center
//     gap-3
//     w-fit
//     bg-indigo-600

//     hover:bg-indigo-700

//     text-white

//     rounded-xl

//     px-5
//     py-3

//     duration-300

//     font-semibold
//     "
//   >
//     <Plus size={20}/>
//     Tambah Barang
//   </button>

// </div>
// <div className="flex flex-col md:flex-row gap-4">

//   {/* Search */}

//   <div className="relative flex-1">

//     <Search
//       size={20}
//       className="
//       absolute
//       left-4
//       top-1/2
//       -translate-y-1/2
//       text-gray-400
//       "
//     />

//     <input
//       type="text"
//       placeholder="Cari Barang..."
//        onChange={(e) => setSearch(e.target.value)}
//       className="
//       w-full

//       bg-white

//       rounded-xl

//       border

//       border-gray-300

//       pl-12

//       pr-4

//       py-3

//       outline-none

//       focus:ring-2

//       focus:ring-indigo-500
//       "
//     />

//   </div>

//   {/* Filter Jenis Barang */}

//   {/* <select
//     className="
//     w-fit

//     md:w-72

//     bg-white

//     border

//     border-gray-300

//     rounded-xl

//     px-4

//     py-3

//     outline-none

//     focus:ring-2

//     focus:ring-indigo-500
//     "
//   >
//     <option value="">
//       Semua Jenis Barang
//     </option>

//     <option value="Minuman">
//       Minuman
//     </option>

//     <option value="Makanan">
//       Makanan
//     </option>

//     <option value="Snack">
//       Snack
//     </option>

//     <option value="Elektronik">
//       Elektronik
//     </option>

//   </select> */}
//   <select
//   value={filterJenis}
//   onChange={(e) => setFilterJenis(e.target.value)}
//   className="
//   w-fit
//   md:w-72
//   bg-white
//   border
//   border-gray-300
//   rounded-xl
//   px-4
//   py-3
//   outline-none
//   focus:ring-2
//   focus:ring-indigo-500
//   "
// >
//   <option value="">
//     Semua Jenis Barang
//   </option>

//   {jenisBarang.map((jenis) => (
//     <option
//       key={jenis.id}
//       value={jenis.id}
//     >
//       {jenis.nama_jenis}
//     </option>
//   ))}
// </select>

// </div>
// <div
// className="
// hidden lg:block

// bg-white

// rounded-2xl

// shadow-md

// overflow-auto
// "
// >

// <table className="w-full">

// <thead className="bg-indigo-600 text-white">

// <tr>

// {/* <th className="px-6 py-4 text-left">
// No
// </th> */}

// <th className="px-6 py-4 text-left">
// Jenis
// </th>

// <th className="px-6 py-4 text-left">
// Nama Barang
// </th>


// <th className="px-6 py-4 text-left">
// Stock
// </th>
// <th className="px-6 py-4 text-left">
// Deskripsi
// </th>

// <th className="px-6 py-4 text-right">
// Harga 
// </th>

// {/* 
// <th className="px-6 py-4 text-center">
// Diskon
// </th> */}
// <th className="px-6 py-4 text-center">
// Total Jumlah 
// </th>

// <th className="px-6 py-4 text-left">
// Expired
// </th>
// <th className="px-6 py-4 text-left">
// Rak
// </th>
// <th className="px-6 py-4 text-center">
// Aksi
// </th>

// </tr>

// </thead>

// <tbody>

// {/* {filteredBarang.map((item, index) => {
  
//   const harga = Number(item.harga_qty) || 0;
// const stock = Number(item.stock) || 0;

// const jumlahTotal = harga * stock;

//   return (
//     <tr
//       key={item.id}
//       className="border-b hover:bg-gray-50"
//     >


//       <td className="px-6 py-4">
//         {item.jenis_barang?.nama_jenis}
//       </td>

//       <td className="px-6 py-4">
//         {item.nama_barang}
//       </td>

//       <td className="px-6 py-4 text-right">
//         {stock}
//       </td>

//       <td className="px-6 py-4">
//         {item.barang_deskripsi}
//       </td>

//       <td className="px-6 py-4 text-right">
//         Rp {harga.toLocaleString("id-ID")}
//       </td>

   

//       <td className="px-6 py-4 text-right font-semibold text-indigo-600">
//         Rp {jumlahTotal.toLocaleString("id-ID")}
//       </td>

//       <td className="px-6 py-4 text-center">
//         <span className="text-red-600">
//           {new Date(item.expired).toLocaleDateString("id-ID", {
//             day: "2-digit",
//             month: "long",
//             year: "numeric",
//           })}
//         </span>
//       </td>

//       <td className="px-6 py-4">
//         {item.rak_barang?.kode_rak}
//       </td>
// <td className="px-6 py-4">

  

// <div className="flex justify-center gap-2">

// <button
//  onClick={() => handleEdit(item)}
// className="
// w-10
// h-10

// rounded-lg

// bg-yellow-500

// text-white

// flex

// items-center

// justify-center
// "
// >

// <Pencil size={18}/>

// </button>

// <button
//   onClick={() => handleDelete(item.id)}
// className="
// w-10
// h-10

// rounded-lg

// bg-red-500

// text-white

// flex

// items-center

// justify-center
// "
// >

// <Trash2 size={18}/>

// </button>

// </div>

// </td>

// </tr>

//  );
// })} */}
//   {filteredBarang.length > 0 ? (
//     filteredBarang.map((item) => {
//       const harga = Number(item.harga) || 0;
//       const stock = Number(item.stock) || 0;
//       const jumlahTotal = harga * stock;

//       return (
//         <tr
//           key={item.id}
//           className="border-b hover:bg-gray-50"
//         >
//           <td className="px-6 py-4">
//             {item.jenis_barang?.nama_jenis}
//           </td>

//           <td className="px-6 py-4">
//             {item.nama_barang}
//           </td>

//           <td className="px-6 py-4 text-right">
//             {stock} {item.satuan_kecil}
//           </td>
          

//           <td className="px-6 py-4">
//             {item.barang_deskripsi}
//           </td>

//           <td className="px-6 py-4 text-right">
//             Rp{harga.toLocaleString("id-ID")} / {item.satuan_kecil}
//           </td>

//           <td className="px-6 py-4 text-right font-semibold text-indigo-600">
//             Rp {jumlahTotal.toLocaleString("id-ID")}
//           </td>

//           <td className="px-6 py-4 text-center">
//             <span className="text-red-600">
//               {new Date(item.expired).toLocaleDateString("id-ID", {
//                 day: "2-digit",
//                 month: "long",
//                 year: "numeric",
//               })}
//             </span>
//           </td>

//           <td className="px-6 py-4">
//             {item.rak_barang?.kode_rak}
//           </td>

//           <td className="px-6 py-4">
//             <div className="flex justify-center gap-2">
//               <button
//                 onClick={() => handleEdit(item)}
//                 className="w-10 h-10 rounded-lg bg-yellow-500 text-white flex items-center justify-center"
//               >
//                 <Pencil size={18} />
//               </button>

//               <button
//                 onClick={() => handleDelete(item.id)}
//                 className="w-10 h-10 rounded-lg bg-red-500 text-white flex items-center justify-center"
//               >
//                 <Trash2 size={18} />
//               </button>
//             </div>
//           </td>
//         </tr>
//       );
//     })
//   ) : (
//     <tr>
//       <td
//         colSpan={9}
//         className="py-10 text-center text-gray-500"
//       >
//         {data.length === 0
//           ? "Belum ada data barang."
//           : "Data tidak Ada."}
//       </td>
//     </tr>
//   )}


// </tbody>

// </table>

// </div>

// {/* Mobile */}
// <div className="space-y-4  lg:hidden">
//   {/* {filteredBarang.map((item) => {
//     const harga = Number(item.harga_qty) || 0;
//     const stock = Number(item.stock) || 0;

//     const jumlahTotal = harga * stock;

//     return (
//       <div
//         key={item.id}
//         className="
//         bg-white
//         rounded-2xl
//         shadow
//         border
//         border-gray-200
//         overflow-hidden
//         "
//       >
        
//         <div className="bg-indigo-600 text-white p-4 flex justify-between items-start">
//           <div className="min-w-0">
//             <p className="text-xs opacity-80">
//               {item.jenis_barang?.nama_jenis}
//             </p>

//             <h2 className="font-bold text-lg break-words">
//               {item.nama_barang}
//             </h2>
//           </div>

//           <div className="flex gap-2">
//             <button
//         onClick={() => handleEdit(item)}
//               className="
//               w-9
//               h-9
//               rounded-lg
//               bg-yellow-500
//               flex
//               justify-center
//               items-center
//               "
//             >
//               <Pencil size={18}/>
//             </button>

//             <button
//               onClick={() => handleDelete(item.id)}
//               className="
//               w-9
//               h-9
//               rounded-lg
//               bg-red-500
//               flex
//               justify-center
//               items-center
//               "
//             >
//               <Trash2 size={18}/>
//             </button>
//           </div>
//         </div>

    
//         <div className="p-4 space-y-3">

//           <div className="flex justify-between">
//             <span className="text-gray-500">
//               Stock
//             </span>

//             <span className="font-semibold">
//               {stock}
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">
//               Rak
//             </span>

//             <span className="font-semibold">
//               {item.rak_barang?.kode_rak}
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">
//               Harga
//             </span>

//             <span className="font-semibold text-green-600">
//               Rp {harga.toLocaleString("id-ID")}
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">
//               Total
//             </span>

//             <span className="font-bold text-indigo-600">
//               Rp {jumlahTotal.toLocaleString("id-ID")}
//             </span>
//           </div>

//           <div>
//             <p className="text-gray-500 mb-1">
//               Deskripsi
//             </p>

//             <div className="bg-gray-50 rounded-lg p-3">
//               {item.barang_deskripsi}
//             </div>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">
//               Expired
//             </span>

//             <span className="text-red-600 font-medium">
//               {new Date(item.expired).toLocaleDateString(
//                 "id-ID",
//                 {
//                   day: "2-digit",
//                   month: "long",
//                   year: "numeric",
//                 }
//               )}
//             </span>
//           </div>

//         </div>
//       </div>
//     );
//   })} */}
//   {filteredBarang.length > 0 ? (
//   filteredBarang.map((item) => {
//     const harga = Number(item.harga) || 0;
//     const stock = Number(item.stock) || 0;
//     const jumlahTotal = harga * stock;

//     return (
//       <div
//         key={item.id}
//         className="
//         bg-white
//         rounded-2xl
//         shadow
//         border
//         border-gray-200
//         overflow-hidden
//         "
//       >
//         {/* Header */}
//         <div className="bg-indigo-600 text-white p-4 flex justify-between items-start">
//           <div className="min-w-0">
//             <p className="text-xs opacity-80">
//               {item.jenis_barang?.nama_jenis}
//             </p>

//             <h2 className="font-bold text-lg break-words">
//               {item.nama_barang}
//             </h2>
//           </div>

//           <div className="flex gap-2">
//             <button
//               onClick={() => handleEdit(item)}
//               className="w-9 h-9 rounded-lg bg-yellow-500 flex justify-center items-center"
//             >
//               <Pencil size={18} />
//             </button>

//             <button
//               onClick={() => handleDelete(item.id)}
//               className="w-9 h-9 rounded-lg bg-red-500 flex justify-center items-center"
//             >
//               <Trash2 size={18} />
//             </button>
//           </div>
//         </div>

//         {/* Body */}
//         <div className="p-4 space-y-3">
//           <div className="flex justify-between">
//             <span className="text-gray-500">Stock</span>
//             <span className="font-semibold">{stock} {item.satuan_kecil}</span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">Rak</span>
//             <span className="font-semibold">
//               {item.rak_barang?.kode_rak}
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">Harga</span>
//             <span className="font-semibold text-green-600">
//               Rp{harga.toLocaleString("id-ID")} {item.satuan_kecil}
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">Total</span>
//             <span className="font-bold text-indigo-600">
//               Rp {jumlahTotal.toLocaleString("id-ID")}
//             </span>
//           </div>

//           <div>
//             <p className="text-gray-500 mb-1">
//               Deskripsi
//             </p>

//             <div className="bg-gray-50 rounded-lg p-3">
//               {item.barang_deskripsi}
//             </div>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-gray-500">Expired</span>

//             <span className="text-red-600 font-medium">
//               {new Date(item.expired).toLocaleDateString("id-ID", {
//                 day: "2-digit",
//                 month: "long",
//                 year: "numeric",
//               })}
//             </span>
//           </div>
//         </div>
//       </div>
//     );
//   })
// ) : (
//   <div className="bg-white rounded-2xl shadow border border-gray-200 p-8 text-center">
//     <Package
//       size={40}
//       className="mx-auto text-gray-300 mb-3"
//     />

//     <h3 className="text-lg font-semibold text-gray-700">
//       {data.length === 0
//         ? "Belum ada data barang"
//         : "Data tidak ada"}
//     </h3>

//     <p className="text-gray-500 mt-2">
//       {data.length === 0
//         ? "Silakan tambahkan barang terlebih dahulu."
//         : "Coba ubah kata kunci pencarian atau filter yang dipilih."}
//     </p>
//   </div>
// )}
// </div>
// </div>
// <TambahBarang
//   //  open={openModal}
//   //   onClose={() => setOpenModal(false)}
//   //   onSubmit={handleCreate}
//   //   loading={saving}
//   //   jenisBarang={jenisBarang}
//   //   rakBarang={rakBarang}
//   open={openModal}
//     onClose={() => {
//     setOpenModal(false);
//     setSelectedBarang(null);
//   }}
//   data={selectedBarang}
//   onSubmit={
//     selectedBarang
//       ? handleUpdate
//       : handleCreate
//   }
//     loading={saving}
//     jenisBarang={jenisBarang}
//     rakBarang={rakBarang}

// />
//     </>
//   )
// }

// export default Barang
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Package,
} from "lucide-react";

import { useMemo, useState } from "react";

import useMasterBarang from "../Hooks/useMasterBarang";
import TambahBarang from "./TambahBarang";

function Barang({
  data = [],
  loading,
  openModal,
  setOpenModal,
  handleCreate,
  handleUpdate,
  saving,
  selectedBarang,
  setSelectedBarang,
  handleDelete,
}) {
  const { jenisBarang = [], rakBarang = [] } =
    useMasterBarang();

  const [search, setSearch] = useState("");
  const [filterJenis, setFilterJenis] = useState("");

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (item) => {
    setSelectedBarang(item);
    setOpenModal(true);
  };

  // =====================================================
  // FILTER
  // =====================================================

  const filteredBarang = useMemo(() => {
    return data.filter((item) => {
      const namaBarang =
        item.nama_barang?.toLowerCase() || "";

      const cocokSearch = namaBarang.includes(
        search.toLowerCase()
      );

      const cocokJenis =
        filterJenis === "" ||
        item.jenis_barang?.id ===
          Number(filterJenis);

      return cocokSearch && cocokJenis;
    });
  }, [data, search, filterJenis]);

  // =====================================================
  // FORMAT RUPIAH
  // =====================================================

  const formatRupiah = (value) => {
    return Number(value || 0).toLocaleString(
      "id-ID"
    );
  };

  // =====================================================
  // KONVERSI STOCK
  // =====================================================

  const getKonversiStock = (item) => {
    const stock = Number(item.stock) || 0;

    const isiSatuanBesar =
      Number(item.isi_satuan_besar) || 0;

    const satuanKecil =
      item.satuan_kecil || "";

    const satuanBesar =
      item.satuan_besar || "";

    // Tidak mempunyai satuan besar
    if (
      !satuanBesar ||
      isiSatuanBesar <= 0
    ) {
      return {
        besar: null,
        kecil: stock,
      };
    }

    const jumlahBesar = Math.floor(
      stock / isiSatuanBesar
    );

    const sisaKecil =
      stock % isiSatuanBesar;

    return {
      besar: jumlahBesar,
      kecil: sisaKecil,
      satuanBesar,
      satuanKecil,
    };
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      <div className="space-y-6">

        {/* =================================================
            HEADER
        ================================================= */}

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Barang
          </h1>

          <p className="text-gray-500 mt-1">
            Kelola data barang dan satuannya.
          </p>
        </div>

        {/* =================================================
            TOTAL + BUTTON
        ================================================= */}

        <div
          className="
            flex
            flex-col
            sm:flex-row

            sm:items-center
            sm:justify-between

            gap-4
          "
        >
          {/* Total */}

          <div
            className="
              inline-flex
              items-center
              gap-2
              w-fit

              bg-green-50
              border
              border-green-200

              rounded-xl

              px-4
              py-2
            "
          >
            <Package
              size={18}
              className="text-green-600"
            />

            <span className="text-sm text-gray-600">
              Total
            </span>

            <span
              className="
                bg-green-600
                text-white

                rounded-full

                px-2
                py-0.5

                text-xs
                font-bold
              "
            >
              {filteredBarang.length}
            </span>
          </div>

          {/* Tambah */}

          <button
            type="button"
            onClick={() => {
              setSelectedBarang(null);
              setOpenModal(true);
            }}
            className="
              w-full
              sm:w-fit

              flex
              items-center
              justify-center
              gap-2

              bg-indigo-600
              hover:bg-indigo-700

              text-white

              rounded-xl

              px-5
              py-3

              font-semibold

              transition
              duration-300
            "
          >
            <Plus size={20} />

            Tambah Barang
          </button>
        </div>

        {/* =================================================
            SEARCH + FILTER
        ================================================= */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-[1fr_auto]

            gap-3
          "
        >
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
                pointer-events-none
              "
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Cari nama barang..."
              className="
                w-full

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

          {/* Filter */}

          <select
            value={filterJenis}
            onChange={(e) =>
              setFilterJenis(e.target.value)
            }
            className="
              w-full
              md:w-72

              bg-white

              border
              border-gray-300

              rounded-xl

              px-4
              py-3

              outline-none

              focus:ring-2
              focus:ring-indigo-500
            "
          >
            <option value="">
              Semua Jenis Barang
            </option>

            {jenisBarang.map((jenis) => (
              <option
                key={jenis.id}
                value={jenis.id}
              >
                {jenis.nama_jenis}
              </option>
            ))}
          </select>
        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (
          <div
            className="
              bg-white
              rounded-2xl
              shadow
              border
              border-gray-200

              p-10

              text-center
              text-gray-500
            "
          >
            Memuat data barang...
          </div>
        ) : filteredBarang.length > 0 ? (
          <>
            {/* =================================================
                DESKTOP TABLE
            ================================================= */}

            <div
              className="
                hidden
                lg:block

                bg-white

                rounded-2xl
                shadow-md

                border
                border-gray-200

                overflow-x-auto
              "
            >
              <table className="w-full min-w-[1100px]">
                <thead>
                  <tr
                    className="
                      bg-gray-50
                      border-b
                      border-gray-200
                    "
                  >
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">
                      Jenis
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">
                      Barang
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">
                      Stock / SATUAN KECIL
                    </th>

                    <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">
                      Harga Kecil
                    </th>

                    <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">
                      Harga Besar
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">
                      Rak
                    </th>

                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-600">
                      Expired
                    </th>

                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-600">
                      Aksi
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBarang.map(
                    (item) => {
                      const harga =
                        Number(item.harga) || 0;

                      const hargaBesar =
                        Number(
                          item.harga_satuan_besar
                        ) || 0;

                      const konversi =
                        getKonversiStock(item);

                      return (
                        <tr
                          key={item.id}
                          className="
                            border-b
                            border-gray-100

                            hover:bg-gray-50

                            transition
                          "
                        >
                          {/* Jenis */}

                          <td className="px-6 py-4">
                            <span className="text-gray-700">
                              {
                                item
                                  .jenis_barang
                                  ?.nama_jenis
                              }
                            </span>
                          </td>

                          {/* Barang */}

                          <td className="px-6 py-4">
                            <div>
                              <p className="font-semibold text-gray-800">
                                {
                                  item.nama_barang
                                }
                              </p>

                              {item.barang_deskripsi && (
                                <p className="text-xs text-gray-500 mt-1 max-w-xs truncate">
                                  {
                                    item.barang_deskripsi
                                  }
                                </p>
                              )}
                            </div>
                          </td>

                          {/* Stock */}

                          <td className="px-6 py-4">
                            <div>
                              <p className="font-bold text-gray-800">
                                {Number(
                                  item.stock || 0
                                ).toLocaleString(
                                  "id-ID"
                                )}{" "}
                                {
                                  item.satuan_kecil
                                }
                              </p>

                              {konversi.besar !==
                                null && (
                                <p className="text-xs text-indigo-600 mt-1">
                                  {konversi.besar}{" "}
                                  {
                                    konversi.satuanBesar
                                  }

                                  {konversi.kecil >
                                    0 &&
                                    ` + ${konversi.kecil} ${konversi.satuanKecil}`}
                                </p>
                              )}
                            </div>
                          </td>

                          {/* Harga kecil */}

                          <td className="px-6 py-4 text-right">
                            <p className="font-semibold text-green-600">
                              Rp{" "}
                              {formatRupiah(
                                harga
                              )}
                            </p>

                            <p className="text-xs text-gray-400">
                              /{" "}
                              {
                                item.satuan_kecil
                              }
                            </p>
                          </td>

                          {/* Harga besar */}

                          <td className="px-6 py-4 text-right">
                            {item.satuan_besar ? (
                              <>
                                <p className="font-semibold text-indigo-600">
                                  Rp{" "}
                                  {formatRupiah(
                                    hargaBesar
                                  )}
                                </p>

                                <p className="text-xs text-gray-400">
                                  /{" "}
                                  {
                                    item.satuan_besar
                                  }
                                </p>

                                <p className="text-xs text-gray-400">
                                  1{" "}
                                  {
                                    item.satuan_besar
                                  }{" "}
                                  ={" "}
                                  {
                                    item.isi_satuan_besar
                                  }{" "}
                                  {
                                    item.satuan_kecil
                                  }
                                </p>
                              </>
                            ) : (
                              <span className="text-gray-400">
                                -
                              </span>
                            )}
                          </td>

                          {/* Rak */}

                          <td className="px-6 py-4">
                            <span className="font-medium text-gray-700">
                              {
                                item.rak_barang
                                  ?.kode_rak
                              }
                            </span>
                          </td>

                          {/* Expired */}

                          <td className="px-6 py-4 text-center">
                            <span className="text-red-600 text-sm">
                              {item.expired
                                ? new Date(
                                    item.expired
                                  ).toLocaleDateString(
                                    "id-ID",
                                    {
                                      day: "2-digit",
                                      month:
                                        "short",
                                      year: "numeric",
                                    }
                                  )
                                : "-"}
                            </span>
                          </td>

                          {/* Aksi */}

                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleEdit(
                                    item
                                  )
                                }
                                className="
                                  w-10
                                  h-10

                                  rounded-lg

                                  bg-yellow-500
                                  hover:bg-yellow-600

                                  text-white

                                  flex
                                  items-center
                                  justify-center

                                  transition
                                "
                              >
                                <Pencil
                                  size={18}
                                />
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleDelete(
                                    item.id
                                  )
                                }
                                className="
                                  w-10
                                  h-10

                                  rounded-lg

                                  bg-red-500
                                  hover:bg-red-600

                                  text-white

                                  flex
                                  items-center
                                  justify-center

                                  transition
                                "
                              >
                                <Trash2
                                  size={18}
                                />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </div>

            {/* =================================================
                MOBILE / TABLET CARD
            ================================================= */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
              {filteredBarang.map((item) => {
                const harga =
                  Number(item.harga) || 0;

                const hargaBesar =
                  Number(
                    item.harga_satuan_besar
                  ) || 0;

                const stock =
                  Number(item.stock) || 0;

                const konversi =
                  getKonversiStock(item);

                return (
                  <div
                    key={item.id}
                    className="
                      bg-white

                      rounded-2xl

                      shadow-md

                      border
                      border-gray-200

                      overflow-hidden
                    "
                  >
                    {/* Header */}

                    <div
                      className="
                        bg-indigo-600
                        text-white

                        p-4

                        flex
                        justify-between
                        items-start

                        gap-3
                      "
                    >
                      <div className="min-w-0">
                        <p className="text-xs opacity-80">
                          {
                            item
                              .jenis_barang
                              ?.nama_jenis
                          }
                        </p>

                        <h2
                          className="
                            font-bold
                            text-lg

                            break-words
                          "
                        >
                          {item.nama_barang}
                        </h2>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(item)
                          }
                          className="
                            w-9
                            h-9

                            rounded-lg

                            bg-yellow-500
                            hover:bg-yellow-600

                            flex
                            items-center
                            justify-center
                          "
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(
                              item.id
                            )
                          }
                          className="
                            w-9
                            h-9

                            rounded-lg

                            bg-red-500
                            hover:bg-red-600

                            flex
                            items-center
                            justify-center
                          "
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>

                    {/* Body */}

                    <div className="p-4 space-y-4">

                      {/* Stock */}

                      <div
                        className="
                          bg-gray-50
                          rounded-xl
                          p-3
                        "
                      >
                        <div className="flex justify-between items-start gap-3">
                          <span className="text-gray-500 text-sm">
                            Stock / Satuan kecil
                          </span>

                          <div className="text-right">
                            <p className="font-bold text-gray-800">
                              {stock.toLocaleString(
                                "id-ID"
                              )}{" "}
                              {
                                item.satuan_kecil
                              }
                            </p>

                            {konversi.besar !==
                              null && (
                              <p className="text-xs text-indigo-600 mt-1">
                                {konversi.besar}{" "}
                                {
                                  konversi.satuanBesar
                                }

                                {konversi.kecil >
                                  0 &&
                                  ` + ${konversi.kecil} ${konversi.satuanKecil}`}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Harga kecil */}

                      <div className="flex justify-between gap-4">
                        <span className="text-gray-500">
                          Harga{" "}
                          {
                            item.satuan_kecil
                          }
                        </span>

                        <span className="font-semibold text-green-600 text-right">
                          Rp{" "}
                          {formatRupiah(
                            harga
                          )}
                        </span>
                      </div>

                      {/* Harga besar */}

                      {item.satuan_besar && (
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-500">
                            Harga{" "}
                            {
                              item.satuan_besar
                            }
                          </span>

                          <div className="text-right">
                            <p className="font-semibold text-indigo-600">
                              Rp{" "}
                              {formatRupiah(
                                hargaBesar
                              )}
                            </p>

                            <p className="text-xs text-gray-400">
                              1{" "}
                              {
                                item.satuan_besar
                              }{" "}
                              ={" "}
                              {
                                item.isi_satuan_besar
                              }{" "}
                              {
                                item.satuan_kecil
                              }
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Rak */}

                      <div className="flex justify-between gap-4">
                        <span className="text-gray-500">
                          Rak
                        </span>

                        <span className="font-semibold text-gray-700">
                          {
                            item.rak_barang
                              ?.kode_rak
                          }
                        </span>
                      </div>

                      {/* Expired */}

                      <div className="flex justify-between gap-4">
                        <span className="text-gray-500">
                          Expired
                        </span>

                        <span className="text-red-600 font-medium text-right">
                          {item.expired
                            ? new Date(
                                item.expired
                              ).toLocaleDateString(
                                "id-ID",
                                {
                                  day: "2-digit",
                                  month:
                                    "long",
                                  year: "numeric",
                                }
                              )
                            : "-"}
                        </span>
                      </div>

                      {/* Deskripsi */}

                      {item.barang_deskripsi && (
                        <div>
                          <p className="text-gray-500 text-sm mb-1">
                            Deskripsi
                          </p>

                          <div
                            className="
                              bg-gray-50
                              rounded-xl
                              p-3

                              text-sm
                              text-gray-700
                            "
                          >
                            {
                              item.barang_deskripsi
                            }
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* =================================================
             EMPTY
          ================================================= */

          <div
            className="
              bg-white

              rounded-2xl

              shadow
              border
              border-gray-200

              p-8
              sm:p-12

              text-center
            "
          >
            <Package
              size={45}
              className="
                mx-auto
                text-gray-300
                mb-4
              "
            />

            <h3 className="text-lg font-semibold text-gray-700">
              {data.length === 0
                ? "Belum ada data barang"
                : "Data tidak ditemukan"}
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              {data.length === 0
                ? "Silakan tambahkan barang terlebih dahulu."
                : "Coba ubah kata kunci pencarian atau filter jenis barang."}
            </p>
          </div>
        )}

        {/* =================================================
            MODAL
        ================================================= */}

        <TambahBarang
          open={openModal}
          onClose={() => {
            setOpenModal(false);
            setSelectedBarang(null);
          }}
          onSubmit={
            selectedBarang
              ? handleUpdate
              : handleCreate
          }
          loading={saving}
          jenisBarang={jenisBarang}
          rakBarang={rakBarang}
          data={selectedBarang}
        />
      </div>
    </>
  );
}

export default Barang;
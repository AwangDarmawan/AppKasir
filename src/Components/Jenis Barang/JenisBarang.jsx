import {
  Search,
  Plus,
  Pencil,
  Trash2,
    Boxes,
} from "lucide-react";
import TambahJenisBarang from "./TambahJenisBarang";

export default function JenisBarang({
  data,
  loading,
  openModal,
  setOpenModal,
     handleCreate,
        saving,
        editId,
  editValue,
  setEditValue,
  handleEdit,
  handleCancelEdit,
  handleUpdate,
 
          handleDelete,
            keyword,
  setKeyword,
}) {

  if (loading) {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
  return (
    <>
    <div className="space-y-6">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Jenis Barang
          </h1>

          <p className="text-gray-500 mt-1">
            Kelola data jenis barang.
          </p>

    {/* Total */}
    <div
      className="
      inline-flex

      items-center

      gap-2

      w-fit

      bg-blue-50

      border

      border-blue-200

      rounded-xl

      px-4

      py-2
      "
    >
      <Boxes
        size={18}
        className="text-blue-600"
      />

      <span className="text-sm text-gray-600">
        Total
      </span>

      <span
        className="
        bg-blue-600

        text-white

        rounded-full

        px-2

        py-0.5

        text-xs

        font-bold
        "
      >
          {data.length}
      </span>
    </div>
        </div>

         
        <button
         onClick={() => setOpenModal(true)}
          className="
          flex
          items-center
          justify-center
          gap-2
          w-fit

          bg-indigo-600

          hover:bg-indigo-700

          duration-300

          text-white

          rounded-xl

          px-5

          py-3

          font-semibold
          "
        >
          <Plus size={20} />

          Tambah Jenis Barang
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
         value={keyword}
  onChange={(e) => setKeyword(e.target.value)}
          type="text"
          placeholder="Cari Jenis Barang..."
          className="
          w-full

          rounded-xl

          border

          border-gray-300

          bg-white

          pl-12

          pr-4

          py-3

          outline-none

          focus:ring-2

          focus:ring-indigo-500
          "
        />

      </div>

      {/* Data tidak ditemukan */}

{!loading && data.length === 0 && keyword !== "" && (
  <div className="bg-white rounded-2xl shadow p-10 text-center">
    <Search
      size={55}
      className="mx-auto text-gray-300"
    />

    <h2 className="mt-4 text-xl font-semibold">
      Data tidak ditemukan
    </h2>

    <p className="text-gray-500 mt-2">
      Tidak ada jenis barang yang cocok dengan pencarian.
    </p>
  </div>
)}

{/* Empty State */}

{/* {!loading && data.length === 0 && keyword === "" && (
  <div className="bg-white rounded-2xl shadow p-10 text-center">
    <Boxes
      size={55}
      className="mx-auto text-gray-300"
    />

    <h2 className="mt-4 text-xl font-semibold">
      Belum ada data
    </h2>

    <p className="text-gray-500 mt-2">
      Silakan tambahkan jenis barang terlebih dahulu.
    </p>
  </div>
)} */}

      {/* Empty State */}

{!loading && data.length === 0 && (
  <div className="bg-white rounded-2xl shadow p-10 text-center">
    <Boxes
      size={55}
      className="mx-auto text-gray-300"
    />

    <h2 className="mt-4 text-xl font-semibold">
      Belum ada data
    </h2>

    <p className="text-gray-500 mt-2">
      Silakan tambahkan jenis barang terlebih dahulu.
    </p>
  </div>
)}

      {/* Desktop */}

      <div
        className="
        hidden

        md:block

        bg-white

        rounded-2xl

        shadow-md

        overflow-hidden
        "
      >

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>

              {/* <th className="px-6 py-4 text-left">
                No
              </th> */}

              <th className="px-6 py-4 text-left">
                Jenis Barang
              </th>

              <th className="px-6 py-4 text-center">
                Aksi
              </th>

            </tr>

          </thead>

          <tbody>

            {data.map((item,index)=>(

              <tr
                key={index}
                className="border-b hover:bg-gray-50"
              >

                {/* <td className="px-6 py-4">
                   {index + 1}
                </td> */}

                {/* <td className="px-6 py-4">
                    {item.nama_jenis}
                </td> */}
                <td className="px-6 py-4">

{editId === item.id ? (

<div className="flex gap-2">

<input
    autoFocus
    value={editValue}
    onChange={(e)=>
        setEditValue(e.target.value)
    }
    className="
    flex-1
    border
    rounded-lg
    px-3
    py-2
    outline-none
    focus:ring-2
    focus:ring-indigo-500
    "
/>

<button
 disabled={saving}
    onClick={async()=>{

        // if(!editValue.trim()) return;

        // setSavingEdit(true);

        // await handleUpdate(
        //     item.id,
        //     {
        //         nama_jenis: editValue
        //     }
        // );
        await handleUpdate(item.id);

        // setSavingEdit(false);

        // setEditId(null);
        // handleCancelEdit();

    }}
    className="
    px-4
    rounded-lg
    bg-indigo-600
    text-white
    "
>
{saving ?"...":"Simpan"}
</button>

<button
      onClick={handleCancelEdit}
    className="
    px-4
    rounded-lg
    border
    "
>
Batal
</button>

</div>

):(

item.nama_jenis

)}

</td>

                <td className="px-6 py-4">

                  <div className="flex justify-center gap-3">

                    <button
                     onClick={() => handleEdit(item)}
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
                      "
                    >
                      <Pencil size={18}/>
                    </button>

                    <button
                    onClick={() => handleDelete(item.id)}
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
                      "
                    >
                      <Trash2 size={18}/>
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Mobile */}

      <div className="space-y-4 md:hidden">

        {data.map((item,index)=>(

          <div
            key={index}
            className="
            bg-white
          
            rounded-2xl

            shadow-md

            p-5
            "
          >

            <div className="flex justify-between">

              <div>

                {/* <span
                  className="
                  bg-indigo-100

                  text-indigo-700

                  text-xs

                  px-3

                  py-1

                  rounded-full
                  "
                >
                 {index + 1}
                </span> */}

                {/* <h2 className="mt-3 font-bold text-lg">
                   {item.nama_jenis}
                </h2> */}
                {editId===item.id ? (

<div className="space-y-3 mt-3">

<input
    autoFocus
    value={editValue}
    onChange={(e)=>
        setEditValue(e.target.value)
    }
    className="
    w-full
    border
    rounded-xl
    px-4
    py-3
    outline-none
    "
/>

<div className="flex gap-2">

<button
   disabled={saving}
    onClick={async()=>{
     

        // setSavingEdit(true);

        // await handleUpdate(
        //     item.id,
        //     {
        //         nama_jenis: editValue
        //     }
        // );

        // setSavingEdit(false);

        // setEditId(null);
        await handleUpdate(item.id);
        // handleCancelEdit();

    }}
    className="
    flex-1
    py-3
    rounded-xl
    bg-indigo-600
    text-white
    "
>
Simpan
</button>

<button
      onClick={handleCancelEdit}
    className="
    flex-1
    py-3
    rounded-xl
    border
    "
>
Batal
</button>

</div>

</div>

):(

<h2 className="mt-3 font-bold text-lg">
    {item.nama_jenis}
</h2>

)}

              </div>

              <div className="flex gap-2">

                <button
                 onClick={() => handleEdit(item)}
                  className="
                  w-10

                  h-10

                  rounded-lg

                  bg-yellow-500

                  text-white

                  flex

                  items-center

                  justify-center
                  "
                >
                  <Pencil size={18}/>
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

                  items-center

                  justify-center
                  "
                >
                  <Trash2 size={18}/>
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
    <TambahJenisBarang
  open={openModal}
  onClose={() => setOpenModal(false)}
  onSubmit={handleCreate}
 
  loading={saving}
   data={data}
/>
    </>
  );
}
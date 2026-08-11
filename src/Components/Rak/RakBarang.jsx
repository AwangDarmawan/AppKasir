import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Warehouse,
} from "lucide-react";
import TambahRak from "./TambahRak";


export default function RakBarang({
    data,loading,openModal,
    setOpenModal,
    handleCreate,
    saving,
    editId,
  editKodeRak,
  editLokasi,

  setEditKodeRak,
  setEditLokasi,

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

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div className="flex flex-col gap-3">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Rak Barang
            </h1>

            <p className="text-gray-500 mt-1">
              Kelola data rak penyimpanan barang.
            </p>
          </div>

          {/* Total */}

          <div
            className="
            inline-flex
            items-center
            gap-2
            w-fit

            bg-orange-50

            border

            border-orange-200

            rounded-xl

            px-4
            py-2
            "
          >
            <Warehouse
              size={18}
              className="text-orange-600"
            />

            <span className="text-sm text-gray-600">
              Total
            </span>

            <span
              className="
              bg-orange-600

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

        {/* Button */}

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

          Tambah Rak
        </button>
      </div>

      {/* Search */}

      <div className="flex flex-col md:flex-row gap-4">

  {/* Search */}

  <div className="relative flex-1">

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
      value={keyword}
  onChange={(e) => setKeyword(e.target.value)}
      className="
      w-fit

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

  {/* Filter Jenis Barang*/}

  {/* <select
    className="
    w-fit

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
      Semua Rak
    </option>

    <option value="Minuman">
      R001
    </option>

    <option value="Makanan">
      R002
    </option>

  </select> */}

</div>

      {/* Desktop */}

      <div
        className="
        hidden
        md:block

        bg-white

        rounded-2xl

        shadow-md

        overflow-auto
        "
      >

        <table className="w-full">

          <thead className="bg-indigo-600 text-white">

            <tr>

              {/* <th className="px-6 py-4 text-left">
                No
              </th> */}

              <th className="px-6 py-4 text-left">
                Kode Rak
              </th>

              <th className="px-6 py-4 text-left">
                Lokasi
              </th>

              {/* <th className="px-6 py-4 text-left">
                Tanggal
              </th> */}

              <th className="px-6 py-4 text-center">
                Aksi
              </th>

            </tr>

          </thead>

          <tbody>

            {data.map((item,index)=>(

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >

                {/* <td className="px-6 py-4">
                  {item}
                </td> */}

                {/* <td className="px-6 py-4 font-semibold">
                  {item.kode_rak}
                </td> */}
                <td className="px-6 py-4">
  {editId === item.id ? (
    <input
      autoFocus
      value={editKodeRak}
      onChange={(e) => setEditKodeRak(e.target.value)}
      className="
        w-full
        border
        rounded-lg
        px-3
        py-2
        outline-none
        focus:ring-2
        focus:ring-indigo-500
      "
    />
  ) : (
    <span className="font-semibold">
      {item.kode_rak}
    </span>
  )}
</td>

                {/* <td className="px-6 py-4">
                  {item.lokasi}
                </td> */}
                <td className="px-6 py-4">
  {editId === item.id ? (
    <input
      value={editLokasi}
      onChange={(e) => setEditLokasi(e.target.value)}
      className="
        w-full
        border
        rounded-lg
        px-3
        py-2
        outline-none
        focus:ring-2
        focus:ring-indigo-500
      "
    />
  ) : (
    item.lokasi
  )}
</td>
{/* 
                <td readOnly className="px-6 py-4 text-black italic">
                  {new Date(item.created_at).toLocaleDateString("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
})}
                </td> */}

                {/* <td className="px-6 py-4">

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

                </td> */}
                <td className="px-6 py-4">
  {editId === item.id ? (
    <div className="flex justify-center gap-2">

      <button
        disabled={saving}
        onClick={() => handleUpdate(item.id)}
        className="
          px-4
          py-2
          rounded-lg
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          disabled:opacity-50
        "
      >
        {saving ? "..." : "Simpan"}
      </button>

      <button
        onClick={handleCancelEdit}
        className="
          px-4
          py-2
          rounded-lg
          border
        "
      >
        Batal
      </button>

    </div>
  ) : (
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
        <Pencil size={18} />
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
        <Trash2 size={18} />
      </button>

    </div>
  )}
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
          key={item.id}
            className="
            bg-white

            rounded-2xl

            shadow-md

            p-5
            "
          >

            <div className="flex justify-between">

              <div>
                <div className="flex-1">

  {editId === item.id ? (
    <>
      <input
        autoFocus
        value={editKodeRak}
        onChange={(e) => setEditKodeRak(e.target.value)}
        placeholder="Kode Rak"
        className="
          w-full
          border
          border-gray-300
          rounded-xl
          px-4
          py-3
          font-semibold
          outline-none
          focus:ring-2
          focus:ring-indigo-500
        "
      />

      <input
        value={editLokasi}
        onChange={(e) => setEditLokasi(e.target.value)}
        placeholder="Lokasi"
        className="
          w-full
          mt-3
          border
          border-gray-300
          rounded-xl
          px-4
          py-3
          outline-none
          focus:ring-2
          focus:ring-indigo-500
        "
      />
    </>
  ) : (
    <>
      <h2 className="text-lg font-bold text-gray-800">
        {item.kode_rak}
      </h2>

      <p className="mt-2 text-gray-600">
        📍 {item.lokasi}
      </p>

      {/* <p className="mt-2 text-sm text-gray-400 italic">
        {new Date(item.created_at).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </p> */}
    </>
  )}

</div>

                {/* <span
                  className="
                  bg-orange-100

                  text-orange-600

                  text-xs

                  px-3

                  py-1

                  rounded-full
                  "
                >
                  #{index + 1}
                </span> */}

                {/* <h2 className="mt-3 text-lg font-bold">
                  {item.kode_rak}
                </h2> */}
             
                {/* <p className="text-gray-500 mt-2">
                  {item.lokasi}
                </p> */}
            
               

              </div>

              {/* <div className="flex flex-col gap-2"> */}
{/* 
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

              </div> */}
              {editId === item.id ? (
  <div className="flex flex-col gap-2">

    <button
      disabled={saving}
      onClick={() => handleUpdate(item.id)}
      className="
        px-4
        py-2
        rounded-lg
        bg-indigo-600
        text-white
      "
    >
      {saving ? "..." : "Simpan"}
    </button>

    <button
      onClick={handleCancelEdit}
      className="
        px-4
        py-2
        rounded-lg
        border
      "
    >
      Batal
    </button>

  </div>
) : (
  <div className="flex flex-col gap-2">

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
)}

            </div>

          </div>

        ))}

      </div>

    </div>

    <TambahRak
    open={openModal}
    onClose={() => setOpenModal(false)}
    onSubmit={handleCreate}
    loading={saving}
/>
    </>
  );
}
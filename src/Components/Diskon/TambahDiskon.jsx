import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function TambahDiskon({
  open,
  onClose,
  onSubmit,
  loading,
  barang,
   diskonBarang,
    data,
}) {
  const [form, setForm] = useState({
    barang_id: "",
    minimal_qty: "",
    diskon: "",
  });
  useEffect(() => {
  if (!open) return;

  if (data) {
    setForm({
      barang_id: data.barang.id,
      minimal_qty: data.minimal_qty,
      diskon: data.diskon,
    });
  } else {
    setForm({
      barang_id: "",
      minimal_qty: "",
      diskon: "",
    });
  }
}, [open, data]);

//   useEffect(() => {
//     if (open) {
//       setForm({
//         barang_id: "",
//         minimal_qty: "",
//         diskon: "",
//       });
//     }
//   }, [open]);

   // Filter barang yang belum memiliki diskon
//   const barangTersedia = barang.filter((item) => {
//     return !diskonBarang.some(
//       (diskon) => diskon.barang?.id === item.id
//     );
//   });
const barangTersedia = barang.filter((item) => {
  // kalau sedang edit, barang yang sedang diedit tetap ditampilkan
  if (data && item.id === data.barang.id) {
    return true;
  }

  return !diskonBarang.some(
    (diskon) => diskon.barang?.id === item.id
  );
});

  if (!open) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     onSubmit({
//       barang_id: Number(form.barang_id),
//       minimal_qty: Number(form.minimal_qty),
//       diskon: Number(form.diskon),
//     });
//   };

const handleSubmit = (e) => {
  e.preventDefault();

  onSubmit({
    id: data?.id,
    barang_id: Number(form.barang_id),
    minimal_qty: Number(form.minimal_qty),
    diskon: Number(form.diskon),
  });
};
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center border-b px-6 py-4">

          <h2 className="text-xl font-bold">
           {data ? "Edit Diskon" : "Tambah Diskon"}
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >

          {/* Barang */}
          <div>

            <label className="font-medium mb-2 block">
              Barang
            </label>

            <select
              name="barang_id"
              value={form.barang_id}
              onChange={handleChange}
              required
              className="
              w-full
              border
              rounded-xl
              px-4
              py-3
              outline-none
              focus:ring-2
              focus:ring-indigo-500
              "
            >

              <option value="">
                Pilih Barang
              </option>

              {barangTersedia.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.nama_barang}
                </option>
              ))}

            </select>

          </div>

          {/* Minimal Qty */}
          <div>

            <label className="font-medium mb-2 block">
              Minimal Qty
            </label>

            <input
              type="number"
              name="minimal_qty"
              value={form.minimal_qty}
              onChange={handleChange}
              required
              className="
              w-full
              border
              rounded-xl
              px-4
              py-3
              outline-none
              focus:ring-2
              focus:ring-indigo-500
              "
            />

          </div>

          {/* Diskon */}
          <div>

            <label className="font-medium mb-2 block">
              Diskon (%)
            </label>

            <input
              type="number"
              name="diskon"
              min="0"
              max="100"
              value={form.diskon}
              onChange={handleChange}
              required
              className="
              w-full
              border
              rounded-xl
              px-4
              py-3
              outline-none
              focus:ring-2
              focus:ring-indigo-500
              "
            />

          </div>

          {/* Button */}
          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="
              px-5
              py-3
              rounded-xl
              border
              font-semibold
              "
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
              px-5
              py-3
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              font-semibold
              disabled:opacity-50
              "
            >
              {loading
        ? "Menyimpan..."
        : data
        ? "Update Barang"
        : "Simpan"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
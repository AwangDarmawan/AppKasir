import { useEffect, useState } from "react";
import { X, Boxes } from "lucide-react";

export default function TambahJenisBarang({
  open,
  onClose,
  onSubmit,
  loading,
}) {
  const [nama, setNama] = useState("");

  useEffect(() => {
    if (open) {
      setNama("");
    }
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nama.trim()) return;

    onSubmit({
        nama_jenis: nama,
    });
  };

  if (!open) return null;

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      bg-black/40
      backdrop-blur-sm
      flex
      items-center
      justify-center
      p-4
      "
    >
      <div
        className="
        w-full
        max-w-lg

        bg-white

        rounded-3xl

        shadow-2xl

        overflow-hidden

        animate-in
        fade-in
        zoom-in-95
        duration-200
        "
      >
        {/* Header */}

        <div
          className="
          flex
          items-center
          justify-between

          px-6
          py-5

          border-b
          "
        >
          <div>

            <h2
              className="
              text-xl
              font-bold
              text-gray-800
              "
            >
              Tambah Jenis Barang
            </h2>

            <p
              className="
              text-sm
              text-gray-500
              mt-1
              "
            >
              Masukkan data jenis barang baru.
            </p>

          </div>

          <button
            onClick={onClose}
            className="
            p-2
            rounded-lg
            hover:bg-gray-100
            "
          >
            <X size={22} />
          </button>
        </div>

        {/* Body */}

        <form
          onSubmit={handleSubmit}
          className="p-6"
        >
          <label
            className="
            font-semibold
            text-gray-700
            "
          >
            Nama Jenis Barang
          </label>

          <div className="relative mt-2">

            <Boxes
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
              autoFocus
              value={nama}
              onChange={(e) =>
                setNama(e.target.value)
              }
              placeholder="Contoh : Minuman"
              className="
              w-full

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

          {/* Footer */}

          <div
            className="
            mt-8

            flex

            flex-col-reverse

            sm:flex-row

            justify-end

            gap-3
            "
          >
            <button
              type="button"
              onClick={onClose}
              className="
              w-full
              sm:w-auto

              px-6

              py-3

              rounded-xl

              border

              border-gray-300

              hover:bg-gray-100
              "
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
              w-full
              sm:w-auto

              px-6

              py-3

              rounded-xl

              bg-indigo-600

              text-white

              font-semibold

              hover:bg-indigo-700

              disabled:opacity-60

              duration-300
              "
            >
              {loading
                ? "Menyimpan..."
                : "Simpan"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}
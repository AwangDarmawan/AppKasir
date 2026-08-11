
import { useEffect, useState } from "react";

export default function TambahBarang({
  open,
  onClose,
  onSubmit,
  loading,
  jenisBarang,
  rakBarang,
  data,
}) {
  const [form, setForm] = useState({
    jenis_id: "",
    rak_id: "",
    nama_barang: "",
    barang_deskripsi: "",
    harga: "",
    satuan_kecil: "",
    satuan_besar: "",
    isi_satuan_besar: "",
    harga_satuan_besar: "",
    stock: "",
    expired: "",
  });

  useEffect(() => {
    if (!open) return;

    if (data) {
      setForm({
        jenis_id: data.jenis_id ?? "",
        rak_id: data.rak_id ?? "",
        nama_barang: data.nama_barang ?? "",
        barang_deskripsi: data.barang_deskripsi ?? "",
        harga: String(data.harga ?? ""),
        satuan_kecil: data.satuan_kecil ?? "",
        satuan_besar: data.satuan_besar ?? "",
        isi_satuan_besar: String(data.isi_satuan_besar ?? ""),
        harga_satuan_besar: String(data.harga_satuan_besar ?? ""),
        stock: String(data.stock ?? ""),
        expired: data.expired?.slice(0, 10) ?? "",
      });
    } else {
      resetForm();
    }
  }, [open, data]);

  const resetForm = () => {
    setForm({
      jenis_id: "",
      rak_id: "",
      nama_barang: "",
      barang_deskripsi: "",
      harga: "",
      satuan_kecil: "",
      satuan_besar: "",
      isi_satuan_besar: "",
      harga_satuan_besar: "",
      stock: "",
      expired: "",
    });
  };

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Field angka
    if (
      [
        "harga",
        "harga_satuan_besar",
        "isi_satuan_besar",
        "stock",
      ].includes(name)
    ) {
      const angka = value.replace(/\D/g, "");

      setForm((prev) => ({
        ...prev,
        [name]: angka,
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatRupiah = (value) => {
    if (!value) return "";

    return Number(value).toLocaleString("id-ID");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onSubmit({
      ...form,
      jenis_id: Number(form.jenis_id),
      rak_id: Number(form.rak_id),
      harga: Number(form.harga),
      isi_satuan_besar: Number(form.isi_satuan_besar),
      harga_satuan_besar: Number(form.harga_satuan_besar),
      stock: Number(form.stock),
    });
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        bg-black/50
        backdrop-blur-sm
        overflow-y-auto
        p-3
        sm:p-5
        md:p-8
      "
    >
      <div
        className="
          min-h-full
          flex
          items-start
          justify-center
          py-4
          sm:py-8
        "
      >
        <form
          onSubmit={handleSubmit}
          className="
            w-full
            max-w-4xl
            bg-white
            rounded-2xl
            shadow-2xl
            overflow-hidden
          "
        >
          {/* HEADER */}
          <div
            className="
              px-4
              py-4
              sm:px-6
              sm:py-5
              border-b
              border-gray-200
              bg-white
            "
          >
            <h2
              className="
                text-xl
                sm:text-2xl
                font-bold
                text-gray-800
              "
            >
              {data ? "Edit Barang" : "Tambah Barang"}
            </h2>

            <p
              className="
                text-sm
                sm:text-base
                text-gray-500
                mt-1
              "
            >
              Lengkapi informasi barang dengan benar.
            </p>
          </div>

          {/* BODY */}
          <div
            className="
              p-4
              sm:p-6
              space-y-6
            "
          >
            {/* INFORMASI UTAMA */}
            <div>
              <h3
                className="
                  text-base
                  sm:text-lg
                  font-bold
                  text-gray-800
                  mb-4
                "
              >
                Informasi Barang
              </h3>

              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  gap-4
                  sm:gap-5
                "
              >
                {/* JENIS */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Jenis Barang
                  </label>

                  <select
                    name="jenis_id"
                    value={form.jenis_id}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      bg-white
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                    required
                  >
                    <option value="">
                      Pilih Jenis Barang
                    </option>

                    {jenisBarang.map((item) => (
                      <option
                        key={item.id}
                        value={item.id}
                      >
                        {item.nama_jenis}
                      </option>
                    ))}
                  </select>
                </div>

                {/* RAK */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Rak Barang
                  </label>

                  <select
                    name="rak_id"
                    value={form.rak_id}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      bg-white
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                    required
                  >
                    <option value="">
                      Pilih Rak Barang
                    </option>

                    {rakBarang.map((item) => (
                      <option
                        key={item.id}
                        value={item.id}
                      >
                        {item.kode_rak}
                      </option>
                    ))}
                  </select>
                </div>

                {/* NAMA */}
                <div className="md:col-span-2">
                  <label className="block mb-2 font-medium text-gray-700">
                    Nama Barang
                  </label>

                  <input
                    type="text"
                    name="nama_barang"
                    value={form.nama_barang}
                    onChange={handleChange}
                    placeholder="Contoh: Aqua 600ml"
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                    required
                  />
                </div>
              </div>
            </div>

            {/* SATUAN */}
            <div>
              <h3
                className="
                  text-base
                  sm:text-lg
                  font-bold
                  text-gray-800
                  mb-4
                "
              >
                Satuan & Harga
              </h3>

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-4
                  gap-4
                "
              >
                {/* SATUAN KECIL */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Satuan Kecil
                  </label>

                  <select
                    name="satuan_kecil"
                    value={form.satuan_kecil}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      bg-white
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                    required
                  >
                    <option value="">
                      Pilih
                    </option>
                    <option value="Pcs">Pcs</option>
                    <option value="Botol">Botol</option>
                    <option value="Kaleng">Kaleng</option>
                    <option value="Liter">Liter</option>
                    <option value="Kg">Kg</option>
                    <option value="Gram">Gram</option>
                    <option value="Sachet">Sachet</option>
                    <option value="Bungkus">Bungkus</option>
                  </select>
                </div>

                {/* HARGA KECIL */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Harga / Satuan Kecil
                  </label>

                  <div className="relative">
                    <span
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-gray-500
                        font-medium
                      "
                    >
                      Rp
                    </span>

                    <input
                      type="text"
                      name="harga"
                      inputMode="numeric"
                      value={formatRupiah(form.harga)}
                      onChange={handleChange}
                      placeholder="0"
                      className="
                        w-full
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
                      required
                    />
                  </div>
                </div>

                {/* SATUAN BESAR */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Satuan Besar
                  </label>

                  <select
                    name="satuan_besar"
                    value={form.satuan_besar}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      bg-white
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                  >
                    <option value="">
                      Pilih
                    </option>
                    <option value="Dus">Dus</option>
                    <option value="Box">Box</option>
                    <option value="Pack">Pack</option>
                    <option value="Karton">Karton</option>
                  </select>
                </div>

                {/* ISI */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Isi / Satuan Besar
                  </label>

                  <input
                    type="number"
                    name="isi_satuan_besar"
                    value={form.isi_satuan_besar}
                    onChange={handleChange}
                    placeholder="Contoh: 15"
                    min="1"
                    className="
                      w-full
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
                </div>

                {/* HARGA BESAR */}
                <div className="sm:col-span-2">
                  <label className="block mb-2 font-medium text-gray-700">
                    Harga / Satuan Besar
                  </label>

                  <div className="relative">
                    <span
                      className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-gray-500
                        font-medium
                      "
                    >
                      Rp
                    </span>

                    <input
                      type="text"
                      name="harga_satuan_besar"
                      inputMode="numeric"
                      value={formatRupiah(
                        form.harga_satuan_besar
                      )}
                      onChange={handleChange}
                      placeholder="Contoh: 50000"
                      className="
                        w-full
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
                </div>
              </div>
            </div>

            {/* STOCK & EXPIRED */}
            <div>
              <h3
                className="
                  text-base
                  sm:text-lg
                  font-bold
                  text-gray-800
                  mb-4
                "
              >
                Persediaan
              </h3>

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  gap-4
                "
              >
                {/* STOCK */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Stock /{form.satuan_kecil}
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                    placeholder="Contoh: 100"
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                    required
                  />
{/* 
                  {form.satuan_kecil && (
                    // <p className="text-xs text-gray-500 mt-2">
                    //   Stock dihitung dalam{" "}
                    //   <b>{form.satuan_kecil}</b>.
                    // </p>
                  )} */}
                </div>

                {/* EXPIRED */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    Expired
                  </label>

                  <input
                    type="date"
                    name="expired"
                    value={form.expired}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500
                    "
                    required
                  />
                </div>
              </div>
            </div>

            {/* DESKRIPSI */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Deskripsi Barang
              </label>

              <textarea
                rows={4}
                name="barang_deskripsi"
                value={form.barang_deskripsi}
                onChange={handleChange}
                placeholder="Masukkan deskripsi barang..."
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  resize-none
                  focus:ring-2
                  focus:ring-indigo-500
                "
              />
            </div>
          </div>

          {/* FOOTER */}
          <div
            className="
              border-t
              border-gray-200
              px-4
              py-4
              sm:px-6
              sm:py-5
              bg-gray-50
              flex
              flex-col-reverse
              sm:flex-row
              sm:justify-end
              gap-3
            "
          >
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="
                w-full
                sm:w-auto
                px-6
                py-3
                rounded-xl
                bg-gray-200
                hover:bg-gray-300
                text-gray-700
                font-semibold
                transition
                disabled:opacity-50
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
                hover:bg-indigo-700
                text-white
                font-semibold
                transition
                disabled:opacity-50
              "
            >
              {loading
                ? "Menyimpan..."
                : data
                ? "Update Barang"
                : "Simpan Barang"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
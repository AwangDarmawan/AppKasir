import { Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

export default function ModalCreateTransaksi({
  open,
  onClose,
  onSubmit,
  loading,
  barangList = [],
  editData = null,
}) {
  // =========================================
  // FORM TRANSAKSI
  // =========================================

  const [form, setForm] = useState({
    nama_pembeli: "",
    uang_diterima: "",
  });

  // =========================================
  // ITEM BARANG
  // =========================================

  const [items, setItems] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // =========================================
  // RESET / LOAD DATA
  // =========================================

  useEffect(() => {
    if (!open) return;

    // =====================================
    // MODE EDIT
    // =====================================

    if (editData) {
      setForm({
        nama_pembeli: editData.nama_pembeli || "",
        uang_diterima: editData.uang_diterima || "",
      });

      const barangEdit = (editData.detail_transaksi || []).map(
        (item) => {
          const barangId =
            item.barang_id || item.barang?.id;

          const barang = barangList.find(
            (barang) =>
              Number(barang.id) === Number(barangId)
          );

          const qtyLama = Number(item.qty || 0);

          // =====================================
          // SATUAN BESAR
          // =====================================

          const isiSatuanBesar = Number(
            barang?.isi_satuan_besar || 1
          );

          // =====================================
          // STOK DI DATABASE = SATUAN KECIL
          // =====================================

          const stockKembali =
            item.jenis_satuan === "besar"
              ? qtyLama * isiSatuanBesar
              : qtyLama;

          // =====================================
          // HARGA
          // =====================================

          const hargaKecil = Number(
            barang?.harga || 0
          );

          const hargaBesar = Number(
            barang?.harga_satuan_besar || 0
          );

          return {
            // ID DETAIL
            detail_id: item.id,

            // ID BARANG
            barang_id: barangId,

            // NAMA
            nama_barang:
              item.barang?.nama_barang ||
              barang?.nama_barang ||
              "",

            // =================================
            // SATUAN
            // =================================

            jenis_satuan:
              item.jenis_satuan || "kecil",

            satuan_kecil:
              barang?.satuan_kecil || "Pcs",

            satuan_besar:
              barang?.satuan_besar || "",

            isi_satuan_besar:
              isiSatuanBesar,

            // =================================
            // HARGA
            // =================================

            // Harga kecil selalu berasal dari barang
            harga_kecil: hargaKecil,

            // Harga besar selalu berasal dari barang
            harga_satuan_besar: hargaBesar,

            // Harga yang digunakan transaksi
            harga_saat_transaksi:
              Number(
                item.harga_saat_transaksi || 0
              ),

            // =================================
            // DISKON
            // =================================

            diskon_persen:
              Number(
                item.diskon_persen || 0
              ),

            diskon_nominal:
              Number(
                item.diskon_nominal || 0
              ),

            // =================================
            // QTY
            // =================================

            qty: qtyLama,

            subtotal:
              Number(item.subtotal || 0),

            // =================================
            // STOCK
            // =================================

            stock:
              Number(barang?.stock || 0) +
              stockKembali,
          };
        }
      );

      setItems(barangEdit);

      return;
    }

    // =====================================
    // MODE CREATE
    // =====================================

    setForm({
      nama_pembeli: "",
      uang_diterima: "",
    });

    setItems([]);
  }, [open, editData, barangList]);

  // =========================================
  // TOTAL HARGA
  // =========================================

  const totalHarga = useMemo(() => {
    return items.reduce(
      (total, item) =>
        total + Number(item.subtotal || 0),
      0
    );
  }, [items]);

  // =========================================
  // SELISIH / KEMBALIAN
  // =========================================

  const selisih =
    Number(form.uang_diterima || 0) -
    totalHarga;

  // =========================================
  // TOTAL ITEM SATUAN KECIL
  // =========================================

  const totalItemKecil = useMemo(() => {
    return items.reduce((total, item) => {
      const qty = Number(item.qty || 0);

      const isiSatuan =
        item.jenis_satuan === "besar"
          ? Number(
              item.isi_satuan_besar || 1
            )
          : 1;

      return total + qty * isiSatuan;
    }, 0);
  }, [items]);

  // =========================================
  // TAMBAH BARANG
  // =========================================

  const tambahBarang = () => {
    setItems((prev) => [
      ...prev,
      {
        barang_id: "",
        nama_barang: "",

        // ===================================
        // SATUAN
        // ===================================

        jenis_satuan: "kecil",

        satuan_kecil: "",
        satuan_besar: "",

        isi_satuan_besar: 1,

        // ===================================
        // HARGA
        // ===================================

        harga_kecil: 0,
        harga_satuan_besar: 0,
        harga_saat_transaksi: 0,

        // ===================================
        // DISKON
        // ===================================

        diskon_persen: 0,
        diskon_nominal: 0,

        // ===================================
        // QTY
        // ===================================

        qty: "",
        subtotal: 0,

        // ===================================
        // STOCK
        // ===================================

        stock: 0,
      },
    ]);
  };

  // =========================================
  // HAPUS BARANG
  // =========================================

  const hapusBarang = (index) => {
    setItems((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // =========================================
  // PILIH BARANG
  // =========================================

  const updateBarang = (index, barangId) => {
    const selected = barangList.find(
      (barang) =>
        Number(barang.id) === Number(barangId)
    );

    if (!selected) return;

    setItems((prev) => {
      const clone = [...prev];

      // =====================================
      // HARGA KECIL
      // =====================================

      const hargaKecil = Number(
        selected.harga || 0
      );

      // =====================================
      // HARGA BESAR
      // =====================================

      const hargaBesar = Number(
        selected.harga_satuan_besar || 0
      );

      // =====================================
      // DISKON
      // =====================================

      const diskonPersen = Number(
        selected.diskon_persen || 0
      );

      const diskonNominal = Number(
        selected.diskon_nominal || 0
      );

      // =====================================
      // UPDATE ITEM
      // =====================================

      clone[index] = {
        ...clone[index],

        barang_id: selected.id,

        nama_barang:
          selected.nama_barang || "",

        // ===================================
        // SATUAN
        // ===================================

        jenis_satuan: "kecil",

        satuan_kecil:
          selected.satuan_kecil || "Pcs",

        satuan_besar:
          selected.satuan_besar || "",

        isi_satuan_besar:
          Number(
            selected.isi_satuan_besar || 1
          ),

        // ===================================
        // HARGA
        // ===================================

        // SIMPAN TERPISAH
        harga_kecil: hargaKecil,

        harga_satuan_besar: hargaBesar,

        // Harga aktif pertama = harga kecil
        harga_saat_transaksi: hargaKecil,

        // ===================================
        // DISKON
        // ===================================

        diskon_persen: diskonPersen,

        diskon_nominal: diskonNominal,

        // ===================================
        // QTY
        // ===================================

        qty: "",

        subtotal: 0,

        // ===================================
        // STOCK
        // ===================================

        stock: Number(
          selected.stock || 0
        ),
      };

      return clone;
    });
  };

  // =========================================
  // UBAH SATUAN
  // =========================================

  const updateJenisSatuan = (
    index,
    jenis
  ) => {
    setItems((prev) => {
      const clone = [...prev];

      const item = clone[index];

      // =====================================
      // AMBIL HARGA SESUAI SATUAN
      // =====================================

      const harga =
        jenis === "besar"
          ? Number(
              item.harga_satuan_besar || 0
            )
          : Number(
              item.harga_kecil || 0
            );

      // =====================================
      // UPDATE
      // =====================================

      clone[index] = {
        ...item,

        jenis_satuan: jenis,

        harga_saat_transaksi: harga,

        // Reset qty
        qty: "",

        // Reset subtotal
        subtotal: 0,

        // Reset diskon nominal hasil perhitungan
        diskon_nominal:
          Number(item.diskon_nominal || 0),
      };

      return clone;
    });
  };

  // =========================================
  // UPDATE QTY
  // =========================================

  const updateQty = (
    index,
    qty
  ) => {
    setItems((prev) => {
      const clone = [...prev];

      const item = clone[index];

      // =====================================
      // KONVERSI QTY
      // =====================================

      let jumlah = Number(qty);

      if (isNaN(jumlah)) {
        jumlah = 0;
      }

      if (jumlah < 0) {
        jumlah = 0;
      }

      // =====================================
      // ISI SATUAN
      // =====================================

      const isiSatuan =
        item.jenis_satuan === "besar"
          ? Number(
              item.isi_satuan_besar || 1
            )
          : 1;

      // =====================================
      // KEBUTUHAN STOCK
      // =====================================

      let jumlahSatuanKecil =
        jumlah * isiSatuan;

      // =====================================
      // CEK STOCK
      // =====================================

      if (
        jumlahSatuanKecil >
        Number(item.stock || 0)
      ) {
        jumlah = Math.floor(
          Number(item.stock || 0) /
            isiSatuan
        );

        jumlahSatuanKecil =
          jumlah * isiSatuan;
      }

      // =====================================
      // HARGA
      // =====================================

      const harga =
        Number(
          item.harga_saat_transaksi || 0
        );

      // =====================================
      // DISKON
      // =====================================

      let potongan = 0;

      // =====================================
      // DISKON PERSEN
      // =====================================

      if (
        Number(
          item.diskon_persen || 0
        ) > 0
      ) {
        potongan =
          harga *
          jumlah *
          (
            Number(
              item.diskon_persen
            ) / 100
          );
      }

      // =====================================
      // DISKON NOMINAL
      // =====================================

      else if (
        Number(
          item.diskon_nominal || 0
        ) > 0
      ) {
        /*
         * Kalau diskon nominal dari database
         * merupakan diskon per transaksi lama,
         * kita hitung berdasarkan qty lama.
         */

        const qtyLama =
          Number(item.qty || 0);

        const perItem =
          qtyLama > 0
            ? Number(
                item.diskon_nominal
              ) / qtyLama
            : Number(
                item.diskon_nominal
              );

        potongan =
          perItem * jumlah;
      }

      // =====================================
      // SUBTOTAL
      // =====================================

      const subtotal =
        harga * jumlah -
        potongan;

      // =====================================
      // UPDATE
      // =====================================

      clone[index] = {
        ...item,

        qty: jumlah,

        diskon_nominal:
          potongan,

        subtotal:
          subtotal < 0
            ? 0
            : subtotal,
      };

      return clone;
    });
  };

  // =========================================
  // BARANG YANG SUDAH DIPILIH
  // =========================================

  const selectedBarangIds =
    items
      .map((item) =>
        Number(item.barang_id)
      )
      .filter(Boolean);

  // =========================================
  // VALIDASI FORM
  // =========================================

  const isInvalid =
    items.length === 0 ||
    items.some(
      (item) =>
        !item.barang_id ||
        !item.qty ||
        Number(item.qty) <= 0
    );

  // =========================================
  // SUBMIT
  // =========================================

  const submit = async (e) => {
    e.preventDefault();

    // =====================================
    // CEGAH DOUBLE SUBMIT
    // =====================================

    if (isSubmitting) return;

    // =====================================
    // CEK MINIMAL BARANG
    // =====================================

    if (items.length === 0) {
      toast.error(
        "Pilih minimal satu barang."
      );
      return;
    }

    // =====================================
    // CEK QTY
    // =====================================

    const qtyKosong =
      items.some(
        (item) =>
          !item.qty ||
          Number(item.qty) <= 0
      );

    if (qtyKosong) {
      toast.error(
        "Qty harus lebih dari 0."
      );
      return;
    }

    // =====================================
    // CEK STOCK
    // =====================================

    const stockKurang =
      items.some((item) => {
        const qty =
          Number(item.qty || 0);

        const isiSatuan =
          item.jenis_satuan === "besar"
            ? Number(
                item.isi_satuan_besar || 1
              )
            : 1;

        const kebutuhanStock =
          qty * isiSatuan;

        return (
          kebutuhanStock >
          Number(item.stock || 0)
        );
      });

    if (stockKurang) {
      toast.error(
        "Qty melebihi stok yang tersedia."
      );
      return;
    }

    // =====================================
    // CEK DUPLIKAT BARANG
    // =====================================

    const barangIds =
      items.map(
        (item) =>
          Number(item.barang_id)
      );

    const duplicate =
      barangIds.some(
        (id, index) =>
          barangIds.indexOf(id) !==
          index
      );

    if (duplicate) {
      toast.error(
        "Barang yang sama tidak boleh dipilih lebih dari satu kali."
      );
      return;
    }

    // =====================================
    // SUBMIT
    // =====================================

    try {
      setIsSubmitting(true);

      await onSubmit({
        nama_pembeli:
          form.nama_pembeli,

        uang_diterima:
          Number(
            form.uang_diterima || 0
          ),

        barang: items.map(
          (item) => ({
            ...item,

            qty:
              Number(
                item.qty || 0
              ),

            harga_kecil:
              Number(
                item.harga_kecil || 0
              ),

            harga_satuan_besar:
              Number(
                item.harga_satuan_besar ||
                  0
              ),

            harga_saat_transaksi:
              Number(
                item.harga_saat_transaksi ||
                  0
              ),

            diskon_persen:
              Number(
                item.diskon_persen ||
                  0
              ),

            diskon_nominal:
              Number(
                item.diskon_nominal ||
                  0
              ),

            subtotal:
              Number(
                item.subtotal || 0
              ),

            isi_satuan_besar:
              Number(
                item.isi_satuan_besar ||
                  1
              ),
          })
        ),
      });

      onClose();
    } catch (err) {
      console.error(err);

      toast.error(
        err?.message ||
          "Gagal menyimpan transaksi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================================
  // JANGAN RENDER JIKA CLOSED
  // =========================================

  if (!open) return null;

  // =========================================
  // RENDER
  // =========================================

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        bg-black/50
        p-3
        sm:p-4
        overflow-y-auto
      "
    >
      <div
        className="
          min-h-full
          flex
          items-start
          md:items-center
          justify-center
          py-4
          sm:py-8
        "
      >
        <form
          onSubmit={submit}
          className="
            bg-white
            rounded-2xl
            shadow-xl
            w-full
            max-w-5xl
            p-4
            sm:p-6
            space-y-5
            sm:space-y-6
          "
        >
          {/* =====================================
              HEADER
          ====================================== */}

          <div>
            <h2
              className="
                text-xl
                sm:text-2xl
                font-bold
                text-gray-800
              "
            >
              {editData
                ? "Edit Transaksi"
                : "Transaksi Baru"}
            </h2>

            <p
              className="
                text-sm
                sm:text-base
                text-gray-500
                mt-1
              "
            >
              {editData
                ? "Ubah data transaksi dan daftar barang."
                : "Tambahkan beberapa barang dalam satu transaksi."}
            </p>
          </div>

          {/* =====================================
              DATA PEMBELI
          ====================================== */}

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-4
            "
          >
            {/* NAMA PEMBELI */}

            <div>
              <label
                className="
                  block
                  font-medium
                  text-sm
                  sm:text-base
                "
              >
                Nama Pembeli
              </label>

              <input
                value={
                  form.nama_pembeli
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    nama_pembeli:
                      e.target.value,
                  })
                }
                className="
                  mt-2
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  p-3
                  outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                "
                placeholder="Masukkan nama pembeli"
                required
              />
            </div>

            {/* UANG DITERIMA */}

            <div>
              <label
                className="
                  block
                  font-medium
                  text-sm
                  sm:text-base
                "
              >
                Uang Diterima
              </label>

              <input
                type="text"
                value={
                  form.uang_diterima
                    ? Number(
                        form.uang_diterima
                      ).toLocaleString(
                        "id-ID"
                      )
                    : ""
                }
                onChange={(e) => {
                  const angka =
                    e.target.value.replace(
                      /\D/g,
                      ""
                    );

                  setForm({
                    ...form,
                    uang_diterima:
                      angka,
                  });
                }}
                className="
                  mt-2
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  p-3
                  outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                "
                placeholder="0"
              />
            </div>
          </div>

          {/* =====================================
              HEADER DAFTAR BARANG
          ====================================== */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-3
            "
          >
            <h3
              className="
                text-lg
                font-bold
                text-gray-800
              "
            >
              Daftar Barang
            </h3>

            <button
              type="button"
              onClick={tambahBarang}
              className="
                w-full
                sm:w-auto
                px-4
                py-3
                rounded-xl
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                font-semibold
                transition
              "
            >
              + Tambah Barang
            </button>
          </div>

          {/* =====================================
              LIST BARANG
          ====================================== */}

          <div
            className="
              space-y-4
              max-h-[55vh]
              overflow-y-auto
              pr-1
            "
          >
            {items.map(
              (item, index) => (
                <div
                  key={
                    item.detail_id ||
                    index
                  }
                  className="
                    border
                    border-gray-200
                    rounded-2xl
                    p-4
                    space-y-4
                    bg-gray-50/50
                  "
                >
                  <div
                    className="
                      grid
                      grid-cols-1
                      sm:grid-cols-2
                      lg:grid-cols-12
                      gap-4
                    "
                  >
                    {/* =================================
                        BARANG
                    ================================== */}

                    <div
                      className="
                        sm:col-span-2
                        lg:col-span-4
                      "
                    >
                      <label
                        className="
                          text-sm
                          font-medium
                        "
                      >
                        Barang
                      </label>

                      <select
                        value={
                          item.barang_id
                        }
                        onChange={(e) =>
                          updateBarang(
                            index,
                            e.target.value
                          )
                        }
                        className="
                          mt-2
                          w-full
                          border
                          border-gray-300
                          rounded-xl
                          p-3
                          bg-white
                          outline-none
                          focus:ring-2
                          focus:ring-indigo-500
                        "
                        required
                      >
                        <option value="">
                          Pilih Barang
                        </option>

                        {barangList
                          .filter(
                            (
                              barang
                            ) => {
                              // Barang yang sedang diedit
                              // tetap ditampilkan

                              if (
                                Number(
                                  item.barang_id
                                ) ===
                                Number(
                                  barang.id
                                )
                              ) {
                                return true;
                              }

                              // Barang tanpa stock
                              // tidak dapat dipilih

                              if (
                                Number(
                                  barang.stock
                                ) <= 0
                              ) {
                                return false;
                              }

                              // Hindari barang duplikat

                              return !selectedBarangIds.includes(
                                Number(
                                  barang.id
                                )
                              );
                            }
                          )
                          .map(
                            (
                              barang
                            ) => (
                              <option
                                key={
                                  barang.id
                                }
                                value={
                                  barang.id
                                }
                              >
                                {
                                  barang.nama_barang
                                }
                              </option>
                            )
                          )}
                      </select>
                    </div>

                    {/* =================================
                        SATUAN
                    ================================== */}

                    <div
                      className="
                        sm:col-span-1
                        lg:col-span-2
                      "
                    >
                      <label
                        className="
                          text-sm
                          font-medium
                        "
                      >
                        Satuan
                      </label>

                      <select
                        value={
                          item.jenis_satuan
                        }
                        onChange={(e) =>
                          updateJenisSatuan(
                            index,
                            e.target.value
                          )
                        }
                        className="
                          mt-2
                          w-full
                          border
                          border-gray-300
                          rounded-xl
                          p-3
                          bg-white
                          outline-none
                          focus:ring-2
                          focus:ring-indigo-500
                        "
                        disabled={
                          !item.barang_id
                        }
                      >
                        <option value="kecil">
                          {item.satuan_kecil ||
                            "Pcs"}
                        </option>

                        {item.satuan_besar && (
                          <option value="besar">
                            {
                              item.satuan_besar
                            }{" "}
                            (
                            {
                              item.isi_satuan_besar
                            }{" "}
                            {
                              item.satuan_kecil
                            }
                            )
                          </option>
                        )}
                      </select>
                    </div>

                    {/* =================================
                        QTY
                    ================================== */}

                    <div
                      className="
                        sm:col-span-1
                        lg:col-span-2
                      "
                    >
                      <label
                        className="
                          text-sm
                          font-medium
                        "
                      >
                        Qty
                      </label>

                      <input
                        type="number"
                        min="0"
                        step="1"
                        max={
                          item.jenis_satuan ===
                          "besar"
                            ? Math.floor(
                                Number(
                                  item.stock ||
                                    0
                                ) /
                                  Number(
                                    item.isi_satuan_besar ||
                                      1
                                  )
                              )
                            : Number(
                                item.stock ||
                                  0
                              )
                        }
                        value={
                          item.qty
                        }
                        onChange={(e) =>
                          updateQty(
                            index,
                            e.target.value
                          )
                        }
                        disabled={
                          !item.barang_id
                        }
                        className="
                          mt-2
                          w-full
                          border
                          border-gray-300
                          rounded-xl
                          p-3
                          outline-none
                          focus:ring-2
                          focus:ring-indigo-500
                          disabled:bg-gray-100
                        "
                      />

                      <p
                        className="
                          mt-1
                          text-xs
                          text-gray-500
                        "
                      >
                        Stock:{" "}
                        {item.stock}{" "}
                        {
                          item.satuan_kecil
                        }
                      </p>
                    </div>

                    {/* =================================
                        HARGA
                    ================================== */}

                    <div
                      className="
                        sm:col-span-1
                        lg:col-span-2
                      "
                    >
                      <label
                        className="
                          text-sm
                          font-medium
                        "
                      >
                        Harga
                      </label>

                      <div
                        className="
                          mt-2
                          border
                          border-gray-300
                          rounded-xl
                          p-3
                          bg-white
                          text-center
                          font-semibold
                          text-green-600
                          min-h-[50px]
                          flex
                          items-center
                          justify-center
                        "
                      >
                        Rp{" "}
                        {Number(
                          item.harga_saat_transaksi ||
                            0
                        ).toLocaleString(
                          "id-ID"
                        )}
                      </div>
                    </div>

                    {/* =================================
                        SUBTOTAL
                    ================================== */}

                    <div
                      className="
                        sm:col-span-1
                        lg:col-span-2
                      "
                    >
                      <label
                        className="
                          text-sm
                          font-medium
                        "
                      >
                        Subtotal
                      </label>

                      <div
                        className="
                          mt-2
                          border
                          border-gray-300
                          rounded-xl
                          p-3
                          bg-white
                          text-center
                          font-bold
                          text-indigo-600
                          min-h-[50px]
                          flex
                          items-center
                          justify-center
                        "
                      >
                        Rp{" "}
                        {Number(
                          item.subtotal ||
                            0
                        ).toLocaleString(
                          "id-ID"
                        )}
                      </div>
                    </div>

                    {/* =================================
                        DISKON
                    ================================== */}

                    <div
                      className="
                        sm:col-span-2
                        lg:col-span-10
                      "
                    >
                      <div
                        className="
                          text-xs
                          text-gray-500
                          mt-1
                        "
                      >
                        {Number(
                          item.diskon_persen ||
                            0
                        ) > 0
                          ? `Diskon ${item.diskon_persen}%`
                          : Number(
                              item.diskon_nominal ||
                                0
                            ) > 0
                          ? `Diskon Rp ${Number(
                              item.diskon_nominal
                            ).toLocaleString(
                              "id-ID"
                            )}`
                          : "Tidak ada diskon"}
                      </div>
                    </div>

                    {/* =================================
                        HAPUS
                    ================================== */}

                    <div
                      className="
                        sm:col-span-2
                        lg:col-span-2
                        flex
                        justify-end
                      "
                    >
                      <button
                        type="button"
                        onClick={() =>
                          hapusBarang(
                            index
                          )
                        }
                        className="
                          w-full
                          sm:w-auto
                          h-11
                          px-4
                          rounded-xl
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          flex
                          items-center
                          justify-center
                          gap-2
                          transition
                        "
                      >
                        <Trash2
                          size={18}
                        />

                        <span>
                          Hapus
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}

            {/* EMPTY */}

            {items.length === 0 && (
              <div
                className="
                  border
                  border-dashed
                  border-gray-300
                  rounded-xl
                  p-8
                  sm:p-10
                  text-center
                  text-gray-500
                "
              >
                Belum ada barang
                yang dipilih.
              </div>
            )}
          </div>

          {/* =====================================
              SUMMARY
          ====================================== */}

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-3
              gap-4
            "
          >
            {/* TOTAL ITEM */}

            <div
              className="
                border
                rounded-xl
                p-4
                text-center
                bg-white
              "
            >
              <p
                className="
                  text-sm
                  text-gray-500
                "
              >
                Total Item
              </p>

              <p
                className="
                  text-2xl
                  font-bold
                  mt-1
                "
              >
                {totalItemKecil}
              </p>

              <p
                className="
                  text-xs
                  text-gray-400
                  mt-1
                "
              >
                Dalam satuan kecil
              </p>
            </div>

            {/* TOTAL HARGA */}

            <div
              className="
                border
                rounded-xl
                p-4
                text-center
                bg-white
              "
            >
              <p
                className="
                  text-sm
                  text-gray-500
                "
              >
                Total Harga
              </p>

              <p
                className="
                  text-2xl
                  font-bold
                  text-indigo-600
                  mt-1
                  break-words
                "
              >
                Rp{" "}
                {totalHarga.toLocaleString(
                  "id-ID"
                )}
              </p>
            </div>

            {/* KEMBALIAN */}

            <div
              className="
                border
                rounded-xl
                p-4
                text-center
                bg-white
              "
            >
              <p
                className="
                  text-sm
                  text-gray-500
                "
              >
                {selisih >= 0
                  ? "Kembalian"
                  : "Minus"}
              </p>

              <p
                className={`
                  text-2xl
                  font-bold
                  mt-1
                  break-words
                  ${
                    selisih >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }
                `}
              >
                {selisih >= 0
                  ? "Rp "
                  : "Rp-"}
                {Math.abs(
                  selisih
                ).toLocaleString(
                  "id-ID"
                )}
              </p>
            </div>
          </div>

          {/* =====================================
              BUTTON
          ====================================== */}

          <div
            className="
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
              className="
                w-full
                sm:w-auto
                px-5
                py-3
                rounded-xl
                bg-gray-200
                hover:bg-gray-300
                font-semibold
                transition
              "
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={
                loading ||
                isSubmitting ||
                isInvalid
              }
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
                disabled:opacity-50
                disabled:cursor-not-allowed
                transition
              "
            >
              {loading ||
              isSubmitting
                ? "Menyimpan..."
                : editData
                ? "Update Transaksi"
                : "Simpan Transaksi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
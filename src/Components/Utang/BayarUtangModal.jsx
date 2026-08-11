import { useEffect, useState } from "react";
import { CreditCard, X, History, ChevronDown } from "lucide-react";

export default function BayarUtangModal({
  open,
  onClose,
  data,
  riwayat = [],
  onSubmit,
  loading = false,
}) {
  const [uangBayar, setUangBayar] = useState("");
  const [showRiwayat, setShowRiwayat] = useState(false);

  // useEffect(() => {
  //   if (open) {
  //     setUangBayar("");
  //   }
  // }, [open]);
  useEffect(() => {
  if (open) {
    setUangBayar("");
    setShowRiwayat(false);
  }
}, [open]);

  if (!open || !data) return null;

  // =====================================================
  // FORMAT RUPIAH
  // =====================================================

  const formatRupiah = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "0";
    }

    return Number(value).toLocaleString("id-ID");
  };

  // =====================================================
  // DATA TRANSAKSI
  // =====================================================

  const totalHarga =
    Number(data.total_harga) || 0;

  const uangDiterima =
    Number(data.uang_diterima) || 0;

  const sisaUtang =
    Math.max(totalHarga - uangDiterima, 0);

  // =====================================================
  // PEMBAYARAN SEKARANG
  // =====================================================

  const nominalBayar =
    Number(uangBayar) || 0;

  // Total uang yang diterima setelah pembayaran
  const totalUangDiterima =
    uangDiterima + nominalBayar;

  // Kembalian jika pembayaran melebihi sisa
  const kembalian =
    Math.max(
      totalUangDiterima - totalHarga,
      0
    );

  // Sisa utang setelah pembayaran
  const sisaSetelahBayar =
    Math.max(
      totalHarga - totalUangDiterima,
      0
    );

  // =====================================================
  // INPUT RUPIAH
  // =====================================================

  const handleChangeUangBayar = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    setUangBayar(value);
  };

  // =====================================================
  // SUBMIT
  // =====================================================

const handleSubmit = (e) => {
  e.preventDefault();

  if (nominalBayar <= 0) {
    return;
  }

  onSubmit({
    id: data.id,
    nominalPembayaran: nominalBayar,
    totalDibayar: totalUangDiterima,
    sisaUtang: sisaSetelahBayar,
    kembalian: kembalian,
  });
};

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
        p-4
      "
    >
      <div
        className="
          w-full
          max-w-lg
          bg-white
          rounded-2xl
          shadow-xl
          overflow-hidden
          max-h-[90vh]
          overflow-y-auto
        "
      >

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div
          className="
            bg-green-600
            text-white
            px-5
            py-4
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-3">

            <CreditCard size={22} />

            <h2 className="text-lg font-bold">
              Bayar Utang
            </h2>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              w-9
              h-9
              rounded-lg
              hover:bg-green-700
              flex
              items-center
              justify-center
            "
          >
            <X size={20} />
          </button>

        </div>

        {/* =====================================================
            BODY
        ===================================================== */}

        <form
          onSubmit={handleSubmit}
          className="p-5 space-y-5"
        >

          {/* =====================================================
              INFORMASI TRANSAKSI
          ===================================================== */}

          <div
            className="
              bg-gray-50
              rounded-xl
              p-4
              space-y-3
            "
          >

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Kode
              </span>

              <span className="font-semibold">
                {data.kode_transaksi}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Pembeli
              </span>

              <span className="font-semibold">
                {data.nama_pembeli}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Total Harga
              </span>

              <span className="font-semibold text-indigo-600">
                Rp {formatRupiah(totalHarga)}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Sudah Dibayar
              </span>

              <span className="font-semibold text-green-600">
                Rp {formatRupiah(uangDiterima)}
              </span>
            </div>

            <div
              className="
                border-t
                pt-3
                flex
                justify-between
                gap-4
              "
            >

              <span className="font-semibold">
                Sisa Utang
              </span>

              <span className="font-bold text-red-600">
                Rp {formatRupiah(sisaUtang)}
              </span>

            </div>

          </div>

          {/* =====================================================
              RIWAYAT PEMBAYARAN
          ===================================================== */}

          {/* =====================================================
    RIWAYAT PEMBAYARAN
===================================================== */}

<div
  className="
    border
    border-gray-200
    rounded-xl
    overflow-hidden
  "
>
  {/* HEADER RIWAYAT */}

  <button
    type="button"
    onClick={() => setShowRiwayat((prev) => !prev)}
    className="
      w-full
      flex
      items-center
      justify-between
      gap-3
      p-4
      bg-gray-50
      hover:bg-gray-100
      duration-200
    "
  >
    <div className="flex items-center gap-2">

      <History
        size={18}
        className="text-indigo-600"
      />

      <div className="text-left">

        <h3 className="font-bold text-gray-700">
          Riwayat Pembayaran
        </h3>

        <p className="text-xs text-gray-500 mt-0.5">
          {riwayat.length > 0
            ? `${riwayat.length} kali pembayaran`
            : "Belum ada pembayaran"}
        </p>

      </div>

    </div>

    <ChevronDown
      size={20}
      className={`
        text-gray-500
        duration-300
        ${showRiwayat ? "rotate-180" : ""}
      `}
    />

  </button>

  {/* ISI RIWAYAT */}

  {showRiwayat && (

    <div
      className="
        border-t
        border-gray-200
        p-4
        bg-white
      "
    >

      {riwayat.length > 0 ? (

        <div className="space-y-3">

          {riwayat.map((item, index) => (

            <div
              key={item.id}
              className="
                border
                border-gray-200
                rounded-xl
                p-4
                bg-gray-50
              "
            >

              {/* HEADER ITEM */}

              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  gap-1
                  mb-3
                "
              >

                <span
                  className="
                    text-sm
                    font-semibold
                    text-gray-700
                  "
                >
                  Pembayaran #{index + 1}
                </span>

                <span
                  className="
                    text-xs
                    text-gray-400
                  "
                >
                  {item.created_at
                    ? new Date(
                        item.created_at
                      ).toLocaleString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "-"}
                </span>

              </div>

              {/* NOMINAL */}

              <div
                className="
                  flex
                  justify-between
                  gap-4
                  py-2
                "
              >

                <span className="text-gray-600">
                  Nominal Pembayaran
                </span>

                <span
                  className="
                    font-bold
                    text-green-600
                    text-right
                  "
                >
                  Rp{" "}
                  {formatRupiah(
                    item.nominal_pembayaran
                  )}
                </span>

              </div>

              {/* TOTAL DIBAYAR */}

              <div
                className="
                  flex
                  justify-between
                  gap-4
                  py-2
                "
              >

                <span className="text-gray-600">
                  Total Dibayar
                </span>

                <span className="font-semibold text-right">
                  Rp{" "}
                  {formatRupiah(
                    item.total_dibayar
                  )}
                </span>

              </div>

              {/* SISA UTANG */}

              <div
                className="
                  flex
                  justify-between
                  gap-4
                  py-2
                "
              >

                <span className="text-gray-600">
                  Sisa Utang
                </span>

                <span
                  className="
                    font-semibold
                    text-red-600
                    text-right
                  "
                >
                  Rp{" "}
                  {formatRupiah(
                    item.sisa_utang
                  )}
                </span>

              </div>

              {/* KEMBALIAN */}

              {Number(item.kembalian) > 0 && (

                <div
                  className="
                    flex
                    justify-between
                    gap-4
                    py-2
                    border-t
                    border-gray-200
                    mt-2
                    pt-3
                  "
                >

                  <span className="text-gray-600">
                    Kembalian
                  </span>

                  <span
                    className="
                      font-semibold
                      text-blue-600
                      text-right
                    "
                  >
                    Rp{" "}
                    {formatRupiah(
                      item.kembalian
                    )}
                  </span>

                </div>

              )}

            </div>

          ))}

        </div>

      ) : (

        <div
          className="
            py-5
            text-center
            text-sm
            text-gray-500
          "
        >
          Belum ada riwayat pembayaran.
        </div>

      )}

    </div>

  )}

</div>
          {/* =====================================================
              INPUT PEMBAYARAN
          ===================================================== */}

          <div>

            <label
              className="
                block
                mb-2
                text-sm
                font-semibold
                text-gray-700
              "
            >
              Nominal Pembayaran
            </label>

            <div className="relative">

              <span
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-500
                  font-semibold
                "
              >
                Rp
              </span>

              <input
                type="text"
                inputMode="numeric"
                value={formatRupiah(uangBayar)}
                onChange={handleChangeUangBayar}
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
                  focus:ring-green-500
                "
              />

            </div>

            <p className="text-xs text-gray-500 mt-2">
              Nominal pembayaran tidak dibatasi.
            </p>

          </div>

          {/* =====================================================
              HASIL PEMBAYARAN
          ===================================================== */}

          {nominalBayar > 0 && (

            <div
              className="
                bg-blue-50
                border
                border-blue-200
                rounded-xl
                p-4
                space-y-3
              "
            >

              <div className="flex justify-between gap-4">

                <span className="text-gray-600">
                  Pembayaran Sekarang
                </span>

                <span className="font-bold text-green-600">
                  Rp {formatRupiah(nominalBayar)}
                </span>

              </div>

              <div className="flex justify-between gap-4">

                <span className="text-gray-600">
                  Total Dibayar
                </span>

                <span className="font-bold">
                  Rp {formatRupiah(totalUangDiterima)}
                </span>

              </div>

              <div className="flex justify-between gap-4">

                <span className="text-gray-600">
                  Sisa Utang
                </span>

                <span
                  className={`font-bold ${
                    sisaSetelahBayar === 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  Rp {formatRupiah(sisaSetelahBayar)}
                </span>

              </div>

              {kembalian > 0 && (

                <div
                  className="
                    border-t
                    border-blue-200
                    pt-3
                    flex
                    justify-between
                    gap-4
                  "
                >

                  <span className="font-semibold">
                    Kembalian
                  </span>

                  <span className="font-bold text-blue-600">
                    Rp {formatRupiah(kembalian)}
                  </span>

                </div>

              )}

              <div
                className="
                  border-t
                  border-blue-200
                  pt-3
                  flex
                  justify-between
                  items-center
                "
              >

                <span className="text-gray-600">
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
                      sisaSetelahBayar === 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                  `}
                >
                  {sisaSetelahBayar === 0
                    ? "Lunas"
                    : "Belum Lunas"}
                </span>

              </div>

            </div>

          )}

          {/* =====================================================
              BUTTON
          ===================================================== */}

          <div className="flex gap-3">

            <button
              type="button"
              onClick={onClose}
              className="
                flex-1
                bg-gray-200
                hover:bg-gray-300
                text-gray-700
                py-3
                rounded-xl
                font-semibold
              "
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={
                loading ||
                nominalBayar <= 0
              }
              className="
                flex-1
                bg-green-600
                hover:bg-green-700
                disabled:bg-gray-400
                text-white
                py-3
                rounded-xl
                font-semibold
              "
            >
              {loading
                ? "Menyimpan..."
                : "Bayar Utang"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}
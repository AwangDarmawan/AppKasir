import {
  Search,
  Wallet,
  Filter,
  Plus,
  CreditCard,
  DollarSign,
} from "lucide-react";
import { useMemo, useState } from "react";

export default function Utang({
  data = [],
  loading = false,
  onBayarUtang,
}) {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");

  // =====================================================
  // DATA UTANG
  // Hanya transaksi yang pembayarannya masih kurang
  // =====================================================

  const dataUtang = useMemo(() => {
    return data
      .filter(
        (item) =>
          Number(item.uang_diterima) < Number(item.total_harga)
      )
      .map((item) => {
        const totalHarga = Number(item.total_harga) || 0;
        const uangDiterima = Number(item.uang_diterima) || 0;

        return {
          ...item,

          total_harga: totalHarga,

          uang_diterima: uangDiterima,

          sisa_utang: totalHarga - uangDiterima,

          status:
            uangDiterima >= totalHarga
              ? "Lunas"
              : "Belum Lunas",
        };
      });
  }, [data]);

  // =====================================================
  // SEARCH + FILTER
  // =====================================================

  const filteredData = useMemo(() => {
    const keywordLower = keyword.toLowerCase();

    return dataUtang.filter((item) => {
      const cocokKeyword =
        item.kode_transaksi
          ?.toLowerCase()
          .includes(keywordLower) ||
        item.nama_pembeli
          ?.toLowerCase()
          .includes(keywordLower);

      const cocokStatus =
        statusFilter === "Semua Status" ||
        item.status === statusFilter;

      return cocokKeyword && cocokStatus;
    });
  }, [dataUtang, keyword, statusFilter]);

  // =====================================================
  // TOTAL UTANG
  // =====================================================

  const totalUtang = useMemo(() => {
    return dataUtang.reduce(
      (total, item) => total + item.sisa_utang,
      0
    );
  }, [dataUtang]);

  // =====================================================
  // FORMAT RUPIAH
  // =====================================================

  const formatRupiah = (value) => {
    return Number(value || 0).toLocaleString("id-ID");
  };

  // =====================================================
  // FORMAT TANGGAL
  // =====================================================

  const formatTanggal = (tanggal) => {
    if (!tanggal) return "-";

    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-10 text-center">
        <Wallet
          size={50}
          className="mx-auto text-gray-300 mb-4"
        />

        <p className="text-gray-500">
          Memuat data utang...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

        <div className="flex flex-col gap-3">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Utang
            </h1>

            <p className="text-gray-500 mt-1">
              Kelola pelanggan yang masih memiliki utang.
            </p>
          </div>

          {/* INFO TOTAL */}

          <div className="flex flex-wrap gap-3">

            {/* JUMLAH UTANG */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                w-fit
                bg-red-50
                border
                border-red-200
                rounded-xl
                px-4
                py-2
              "
            >
              <Wallet
                size={18}
                className="text-red-600"
              />

              <span className="text-sm text-gray-600">
                Orang punya Utang
              </span>

              <span
                className="
                  bg-red-600
                  text-white
                  rounded-full
                  px-2
                  py-0.5
                  text-xs
                  font-bold
                "
              >
                {dataUtang.length}
              </span>
            </div>

            {/* NOMINAL UTANG */}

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
              <CreditCard
                size={18}
                className="text-orange-600"
              />

              <span className="text-sm text-gray-600">
                Nominal Keseluruhan
              </span>

              <span className="font-bold text-orange-600">
                Rp {formatRupiah(totalUtang)}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          SEARCH & FILTER
      ===================================================== */}

      <div className="flex flex-col lg:flex-row gap-4">

        {/* SEARCH */}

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
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Cari kode transaksi atau nama pembeli..."
            className="
              w-fit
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

        {/* FILTER */}

        {/* <div className="relative lg:w-64">

          <Filter
            size={18}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-gray-400
              pointer-events-none
            "
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="
              w-fit
              bg-white
              border
              border-gray-300
              rounded-xl
              pl-11
              pr-4
              py-3
              outline-none
              focus:ring-2
              focus:ring-indigo-500
              appearance-none
            "
          >
            <option value="Belum Lunas">
              Belum Lunas
            </option>

           
          </select>

        </div> */}
        <div className="relative">
  <DollarSign
    size={18}
    className="
      absolute
      left-4
      top-1/2
      -translate-y-1/2
      text-gray-400
      pointer-events-none
    "
  />

  <button
    type="button"
    onClick={() => setStatusFilter("Belum Lunas")}
    className="
      bg-white
      border
      border-gray-300
      rounded-xl
      pl-11
      pr-4
      py-3
      outline-none
      focus:ring-2
      focus:ring-indigo-500
      text-gray-700
      font-medium
    "
  >
    Belum Lunas
  </button>
</div>

      </div>

      {/* =====================================================
          DESKTOP
      ===================================================== */}

      <div
        className="
          hidden
          xl:block
          bg-white
          rounded-2xl
          shadow-md
          overflow-hidden
        "
      >

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-indigo-600 text-white">

              <tr>

                <th className="px-6 py-4 text-left">
                  Kode
                </th>

                <th className="px-6 py-4 text-left">
                  Nama Pembeli
                </th>

                <th className="px-6 py-4 text-right">
                  Total
                </th>

                <th className="px-6 py-4 text-right">
                  Dibayar
                </th>

                <th className="px-6 py-4 text-right">
                  Sisa
                </th>

                <th className="px-6 py-4 text-center">
                  Status
                </th>

                <th className="px-6 py-4 text-left">
                  Tanggal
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
                    className="
                      border-b
                      border-gray-200
                      hover:bg-gray-50
                      duration-200
                    "
                  >

                    {/* KODE */}

                    <td className="px-6 py-4 font-semibold">
                      {item.kode_transaksi}
                    </td>

                    {/* PEMBELI */}

                    <td className="px-6 py-4">
                      {item.nama_pembeli}
                    </td>

                    {/* TOTAL */}

                    <td className="px-6 py-4 text-right font-semibold">
                      Rp {formatRupiah(item.total_harga)}
                    </td>

                    {/* DIBAYAR */}

                    <td className="px-6 py-4 text-right font-semibold text-green-600">
                      Rp {formatRupiah(item.uang_diterima)}
                    </td>

                    {/* SISA */}

                    <td className="px-6 py-4 text-right font-bold text-red-600">
                      Rp {formatRupiah(item.sisa_utang)}
                    </td>

                    {/* STATUS */}

                    <td className="px-6 py-4 text-center">

                      <span
                        className="
                          inline-flex
                          px-3
                          py-1
                          rounded-full
                          bg-red-100
                          text-red-700
                          text-xs
                          font-bold
                        "
                      >
                        {item.status}
                      </span>

                    </td>

                    {/* TANGGAL */}

                    <td className="px-6 py-4">
                      {formatTanggal(item.created_at)}
                    </td>

                    {/* AKSI */}

                    <td className="px-6 py-4">

                      <div className="flex justify-center">

                        <button
                          type="button"
                          onClick={() =>
                            onBayarUtang?.(item)
                          }
                          className="
                            flex
                            items-center
                            gap-2
                            bg-green-600
                            hover:bg-green-700
                            text-white
                            px-4
                            py-2
                            rounded-xl
                            font-semibold
                            duration-300
                          "
                        >
                          <Plus size={18} />

                          Bayar
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={8}
                    className="py-16 text-center"
                  >

                    <Wallet
                      size={55}
                      className="
                        mx-auto
                        text-gray-300
                        mb-4
                      "
                    />

                    <h3
                      className="
                        text-xl
                        font-bold
                        text-gray-700
                      "
                    >
                      {keyword
                        ? "Data Tidak Ditemukan"
                        : "Belum Ada Data Utang"}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      {keyword
                        ? `Tidak ada transaksi yang sesuai dengan "${keyword}".`
                        : "Data utang akan muncul setelah terdapat transaksi yang belum lunas."}
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* =====================================================
          MOBILE & TABLET
      ===================================================== */}

      <div className="space-y-5 xl:hidden">

        {filteredData.length > 0 ? (

          filteredData.map((item) => (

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

              {/* CARD HEADER */}

              <div
                className="
                  bg-indigo-600
                  text-white
                  p-5
                "
              >

                <div className="flex justify-between gap-4">

                  <div>

                    <p className="text-sm opacity-80">
                      Kode Transaksi
                    </p>

                    <h2 className="text-xl font-bold">
                      {item.kode_transaksi}
                    </h2>

                  </div>

                  <span
                    className="
                      h-fit
                      bg-red-500
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      font-semibold
                      whitespace-nowrap
                    "
                  >
                    {item.status}
                  </span>

                </div>

              </div>

              {/* CARD BODY */}

              <div className="p-5 space-y-4">

                <div className="flex justify-between gap-4">

                  <span className="text-gray-500">
                    Nama Pembeli
                  </span>

                  <span className="font-semibold text-right">
                    {item.nama_pembeli}
                  </span>

                </div>

                <div className="flex justify-between gap-4">

                  <span className="text-gray-500">
                    Total Belanja
                  </span>

                  <span className="font-semibold text-indigo-600">
                    Rp {formatRupiah(item.total_harga)}
                  </span>

                </div>

                <div className="flex justify-between gap-4">

                  <span className="text-gray-500">
                    Sudah Dibayar
                  </span>

                  <span className="font-semibold text-green-600">
                    Rp {formatRupiah(item.uang_diterima)}
                  </span>

                </div>

                <div className="flex justify-between gap-4">

                  <span className="text-gray-500">
                    Sisa Utang
                  </span>

                  <span className="font-bold text-red-600">
                    Rp {formatRupiah(item.sisa_utang)}
                  </span>

                </div>

                <div className="flex justify-between gap-4">

                  <span className="text-gray-500">
                    Tanggal
                  </span>

                  <span className="text-right">
                    {formatTanggal(item.created_at)}
                  </span>

                </div>

              </div>

              {/* CARD ACTION */}

              <div className="border-t p-4">

                <button
                  type="button"
                  onClick={() =>
                    onBayarUtang?.(item)
                  }
                  className="
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-2
                    bg-green-600
                    hover:bg-green-700
                    text-white
                    py-3
                    rounded-xl
                    font-semibold
                    duration-300
                  "
                >

                  <CreditCard size={20} />

                  Bayar Utang

                </button>

              </div>

            </div>

          ))

        ) : (

          <div
            className="
              bg-white
              rounded-2xl
              shadow-md
              border
              border-gray-200
              p-10
              text-center
            "
          >

            <Wallet
              size={55}
              className="
                mx-auto
                text-gray-300
                mb-4
              "
            />

            <h3
              className="
                text-xl
                font-bold
                text-gray-700
              "
            >
              {keyword
                ? "Data Tidak Ditemukan"
                : "Belum Ada Data Utang"}
            </h3>

            <p className="text-gray-500 mt-2">
              {keyword
                ? `Tidak ada transaksi yang sesuai dengan "${keyword}".`
                : "Data akan muncul setelah terdapat transaksi yang belum lunas."}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}
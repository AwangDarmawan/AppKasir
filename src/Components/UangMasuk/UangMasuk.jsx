import {
  CalendarDays,
  ChevronDown,
  Wallet,
} from "lucide-react";

import { useMemo, useState } from "react";

export default function UangMasuk({
  data = {},
  loading = false,
}) {

  const [periode, setPeriode] =
    useState("hariIni");


  // =========================================
  // DATA
  // =========================================

  const nominal =
    Number(data[periode]) || 0;


  // =========================================
  // LABEL
  // =========================================

  const labelPeriode = useMemo(() => {

    switch (periode) {

      case "hariIni":
        return "Hari Ini";

      case "tigaHari":
        return "3 Hari Terakhir";

      case "mingguIni":
        return "Minggu Ini";

      case "bulanIni":
        return "Bulan Ini";

      default:
        return "Hari Ini";
    }

  }, [periode]);


  // =========================================
  // FORMAT RUPIAH
  // =========================================

  const formatRupiah = (value) => {

    return Number(
      value || 0
    ).toLocaleString(
      "id-ID"
    );

  };


  if (loading) {

    return (
      <div
        className="
          bg-white
          rounded-2xl
          shadow-md
          p-5
        "
      >
        <p className="text-gray-500">
          Memuat uang masuk...
        </p>
      </div>
    );

  }


  return (

    <div
      className="
        bg-white
        rounded-2xl
        shadow-md
        p-5
      "
    >

      {/* =====================================
          HEADER
      ===================================== */}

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

        <div className="flex items-center gap-3">

          <div
            className="
              w-11
              h-11
              rounded-xl
              bg-green-100
              text-green-600
              flex
              items-center
              justify-center
            "
          >

            <Wallet size={22} />

          </div>


          <div>

            <p
              className="
                text-sm
                text-gray-500
              "
            >
              Uang Masuk
            </p>

            <h2
              className="
                text-2xl
                font-bold
                text-gray-800
              "
            >
              Rp {formatRupiah(nominal)}
            </h2>

          </div>

        </div>


        {/* =================================
            FILTER
        ================================= */}

        <div className="relative">

          <CalendarDays
            size={17}
            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-gray-400
              pointer-events-none
            "
          />


          <select
            value={periode}
            onChange={(e) =>
              setPeriode(
                e.target.value
              )
            }
            className="
              appearance-none
              bg-gray-50
              border
              border-gray-200
              rounded-xl
              pl-10
              pr-9
              py-2.5
              text-sm
              font-semibold
              text-gray-700
              outline-none
              focus:ring-2
              focus:ring-green-500
            "
          >

            <option value="hariIni">
              Hari Ini
            </option>

            <option value="tigaHari">
              3 Hari Terakhir
            </option>

            <option value="mingguIni">
              Minggu Ini
            </option>

            <option value="bulanIni">
              Bulan Ini
            </option>

          </select>


          <ChevronDown
            size={16}
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-gray-400
              pointer-events-none
            "
          />

        </div>

      </div>


      {/* =====================================
          INFO
      ===================================== */}

      <div
        className="
          mt-5
          pt-4
          border-t
          border-gray-100
        "
      >

        <p
          className="
            text-sm
            text-gray-500
          "
        >
          Total uang masuk{" "}
          <span
            className="
              font-semibold
              text-gray-700
            "
          >
            {labelPeriode}
          </span>
        </p>

      </div>

    </div>

  );
}
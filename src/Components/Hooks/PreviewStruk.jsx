import { Printer, X } from "lucide-react";

export default function PreviewStruk({
  trx,
  onClose,
}) {
  if (!trx) return null;

  const detail =
    trx.detail_transaksi || [];

  // =====================================================
  // TOTAL ITEM
  // =====================================================

  const totalItem = detail.reduce(
    (total, item) =>
      total + Number(item.qty || 0),
    0
  );

  // =====================================================
  // TOTAL DISKON
  // =====================================================

  const totalDiskon = detail.reduce(
    (total, item) =>
      total +
      Number(
        item.diskon_nominal || 0
      ),
    0
  );

  // =====================================================
  // TOTAL TRANSAKSI
  // =====================================================

  const totalHarga = Number(
    trx.total_harga || 0
  );

  const uangDiterima = Number(
    trx.uang_diterima || 0
  );

  const kembalian = Number(
    trx.kembalian || 0
  );

  // =====================================================
  // TANGGAL
  // =====================================================

  const tanggal = new Date(
    trx.created_at
  );

  const tanggalStr =
    tanggal.toLocaleDateString(
      "id-ID",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );

  const jamStr =
    tanggal.toLocaleTimeString(
      "id-ID",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );

  // =====================================================
  // FORMAT RUPIAH
  // =====================================================

  const formatRupiah = (value) => {
    return `Rp ${Number(
      value || 0
    ).toLocaleString("id-ID")}`;
  };

  // =====================================================
  // FORMAT QTY + SATUAN
  // =====================================================

  const formatQty = (item) => {
    const qty = Number(
      item?.qty || 0
    );

    const jenisSatuan = String(
      item?.jenis_satuan || "kecil"
    ).toLowerCase();

    const satuanBesar =
      item?.barang?.satuan_besar || "";

    const satuanKecil =
      item?.barang?.satuan_kecil || "";

    // ===============================================
    // JIKA PILIH SATUAN BESAR
    // ===============================================

    if (
      jenisSatuan === "besar"
    ) {
      return `${qty} ${satuanBesar}`.trim();
    }

    // ===============================================
    // JIKA PILIH SATUAN KECIL
    // ===============================================

    return `${qty} ${satuanKecil}`.trim();
  };

  // =====================================================
  // PRINT
  // =====================================================

  const handlePrint = () => {
    const printWindow =
      window.open(
        "",
        "_blank",
        "width=400,height=700"
      );

    if (!printWindow) {
      alert(
        "Popup diblokir browser. Silakan izinkan popup."
      );
      return;
    }

    // ===================================================
    // DETAIL UNTUK PRINT
    // ===================================================

    const detailHTML = detail
      .map(
        (item) => `
          <div class="item">

            <div class="item-name">
              ${
                item.barang
                  ?.nama_barang || "-"
              }
            </div>

            <div class="item-row">

              <span>
                ${formatQty(item)} ×
                ${formatRupiah(
                  item.harga_saat_transaksi
                )}
              </span>

              <span>
                ${formatRupiah(
                  item.subtotal
                )}
              </span>

            </div>

            ${
              Number(
                item.diskon_nominal || 0
              ) > 0
                ? `
                  <div class="discount">
                    Diskon
                    ${formatRupiah(
                      item.diskon_nominal
                    )}
                  </div>
                `
                : ""
            }

          </div>
        `
      )
      .join("");

    // ===================================================
    // HTML PRINT
    // ===================================================

    printWindow.document.write(`
      <!DOCTYPE html>

      <html>

        <head>

          <meta charset="UTF-8" />

          <title>
            ${trx.kode_transaksi || "Struk"}
          </title>

          <style>

            * {
              box-sizing: border-box;
            }

            html,
            body {
              margin: 0;
              padding: 0;
              width: 58mm;
            }

            body {
              font-family: Arial, sans-serif;
              color: #000;
              font-size: 10px;
            }

            .struk {
              width: 58mm;
              padding: 3mm;
            }

            .center {
              text-align: center;
            }

            .title {
              font-size: 16px;
              font-weight: bold;
              margin-bottom: 3px;
            }

            .subtitle {
              font-size: 10px;
            }

            .line {
              border-top: 1px dashed #000;
              margin: 8px 0;
            }

            .info {
              font-size: 9px;
              line-height: 1.5;
            }

            .row {
              display: flex;
              justify-content: space-between;
              gap: 5px;
              margin: 4px 0;
            }

            .item {
              margin-bottom: 8px;
            }

            .item-name {
              font-weight: bold;
              margin-bottom: 3px;
              word-break: break-word;
            }

            .item-row {
              display: flex;
              justify-content: space-between;
              gap: 5px;
            }

            .discount {
              font-size: 9px;
              margin-top: 2px;
            }

            .total {
              font-size: 13px;
              font-weight: bold;
              margin-top: 6px;
            }

            .footer {
              text-align: center;
              font-size: 9px;
              margin-top: 10px;
              line-height: 1.5;
            }

            @page {
              size: 58mm auto;
              margin: 0;
            }

            @media print {

              html,
              body {
                width: 58mm;
                margin: 0;
                padding: 0;
              }

              .struk {
                width: 58mm;
                padding: 3mm;
              }

            }

          </style>

        </head>

        <body>

          <div class="struk">

            <!-- TOKO -->

            <div class="center">

              <div class="title">
                KASIR APP
              </div>

              <div class="subtitle">
                Toko Anda
              </div>

            </div>

            <div class="line"></div>

            <!-- INFORMASI -->

            <div class="info">

              <div>
                Kode:
                ${
                  trx.kode_transaksi ||
                  "-"
                }
              </div>

              <div>
                Pembeli:
                ${
                  trx.nama_pembeli ||
                  "-"
                }
              </div>

              <div>
                ${tanggalStr}
                ${jamStr}
              </div>

            </div>

            <div class="line"></div>

            <!-- DETAIL BARANG -->

            ${detailHTML}

            <div class="line"></div>

            <!-- TOTAL -->

            <div>

              <div class="row">

                <span>
                  Total Item
                </span>

                <span>
                  ${totalItem}
                </span>

              </div>

              <div class="row">

                <span>
                  Total Diskon
                </span>

                <span>
                  ${formatRupiah(
                    totalDiskon
                  )}
                </span>

              </div>

              <div class="row total">

                <span>
                  TOTAL
                </span>

                <span>
                  ${formatRupiah(
                    totalHarga
                  )}
                </span>

              </div>

            </div>

            <div class="line"></div>

            <!-- PEMBAYARAN -->

            <div>

              <div class="row">

                <span>
                  Uang Diterima
                </span>

                <span>
                  ${formatRupiah(
                    uangDiterima
                  )}
                </span>

              </div>

              <div class="row">

                <span>
                  ${
                    kembalian < 0
                      ? "Kekurangan"
                      : "Kembalian"
                  }
                </span>

                <span>

                  ${
                    kembalian < 0
                      ? "-"
                      : ""
                  }

                  ${formatRupiah(
                    Math.abs(
                      kembalian
                    )
                  )}

                </span>

              </div>

            </div>

            <div class="line"></div>

            <!-- FOOTER -->

            <div class="footer">

              <div>
                <strong>
                  Terima kasih
                </strong>
              </div>

              <div>
                Selamat berbelanja kembali
              </div>

            </div>

          </div>

          <script>

            window.onload = function () {

              window.focus();

              window.print();

              window.onafterprint =
                function () {
                  window.close();
                };

            };

          </script>

        </body>

      </html>
    `);

    printWindow.document.close();
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <div className="fixed inset-0 z-50 bg-white/10 flex items-center justify-center p-4">

      <div className="w-full max-w-md max-h-[95vh] overflow-hidden bg-white rounded-2xl shadow-2xl">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex items-center justify-between p-4 border-b">

          <div>

            <h2 className="text-lg font-bold text-gray-800">
              Preview Struk
            </h2>

            <p className="text-xs text-gray-500">
              {trx.kode_transaksi}
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              w-9
              h-9
              rounded-lg
              flex
              items-center
              justify-center
              bg-gray-100
              hover:bg-gray-200
            "
          >
            <X size={18} />
          </button>

        </div>

        {/* =================================================
            PREVIEW
        ================================================= */}

        <div className="bg-gray-100 p-4 overflow-y-auto max-h-[70vh]">

          <div
            className="
              mx-auto
              w-full
              max-w-[300px]
              bg-white
              text-black
              shadow
              px-5
              py-6
              font-mono
              text-xs
            "
          >

            {/* TOKO */}

            <div className="text-center">

              <h1 className="text-lg font-bold">
                KASIR APP
              </h1>

              <p>
                Toko Anda
              </p>

              <p className="text-[10px] text-gray-500">
                Sistem Kasir
              </p>

            </div>

            <div className="border-t border-dashed border-black my-3" />

            {/* INFORMASI */}

            <div className="space-y-1 text-[10px]">

              <div className="flex justify-between gap-3">

                <span>
                  Kode
                </span>

                <span className="font-bold text-right">
                  {trx.kode_transaksi ||
                    "-"}
                </span>

              </div>

              <div className="flex justify-between gap-3">

                <span>
                  Pembeli
                </span>

                <span className="font-bold text-right">
                  {trx.nama_pembeli ||
                    "-"}
                </span>

              </div>

              <div className="flex justify-between gap-3">

                <span>
                  Tanggal
                </span>

                <span className="text-right">
                  {tanggalStr}
                </span>

              </div>

              <div className="flex justify-between">

                <span>
                  Waktu
                </span>

                <span>
                  {jamStr}
                </span>

              </div>

            </div>

            <div className="border-t border-dashed border-black my-3" />

            {/* =================================================
                BARANG
            ================================================= */}

            <div className="space-y-3">

              {detail.map(
                (item) => (

                  <div
                    key={item.id}
                    className="space-y-1"
                  >

                    {/* NAMA BARANG */}

                    <p className="font-bold break-words">
                      {item.barang
                        ?.nama_barang ||
                        "-"}
                    </p>

                    {/* QTY + SATUAN */}

                    <div className="flex justify-between gap-2">

                      <span>

                        {formatQty(
                          item
                        )}

                        {" × "}

                        {formatRupiah(
                          item.harga_saat_transaksi
                        )}

                      </span>

                      <span className="font-bold">

                        {formatRupiah(
                          item.subtotal
                        )}

                      </span>

                    </div>

                    {/* DISKON */}

                    {Number(
                      item.diskon_nominal ||
                        0
                    ) > 0 && (

                      <p className="text-[9px]">

                        Diskon{" "}

                        {formatRupiah(
                          item.diskon_nominal
                        )}

                      </p>

                    )}

                  </div>

                )
              )}

            </div>

            <div className="border-t border-dashed border-black my-3" />

            {/* =================================================
                TOTAL
            ================================================= */}

            <div className="space-y-2">

              <div className="flex justify-between">

                <span>
                  Total Item
                </span>

                <span>
                  {totalItem}
                </span>

              </div>

              <div className="flex justify-between">

                <span>
                  Total Diskon
                </span>

                <span>
                  {formatRupiah(
                    totalDiskon
                  )}
                </span>

              </div>

              <div className="flex justify-between font-bold text-sm">

                <span>
                  TOTAL
                </span>

                <span>
                  {formatRupiah(
                    totalHarga
                  )}
                </span>

              </div>

            </div>

            <div className="border-t border-dashed border-black my-3" />

            {/* =================================================
                PEMBAYARAN
            ================================================= */}

            <div className="space-y-2">

              <div className="flex justify-between">

                <span>
                  Uang Diterima
                </span>

                <span>
                  {formatRupiah(
                    uangDiterima
                  )}
                </span>

              </div>

              <div
                className={`
                  flex
                  justify-between
                  font-bold
                  ${
                    kembalian < 0
                      ? "text-red-600"
                      : ""
                  }
                `}
              >

                <span>

                  {kembalian < 0
                    ? "Kekurangan"
                    : "Kembalian"}

                </span>

                <span>

                  {kembalian < 0
                    ? "-"
                    : ""}

                  {formatRupiah(
                    Math.abs(
                      kembalian
                    )
                  )}

                </span>

              </div>

            </div>

            <div className="border-t border-dashed border-black my-3" />

            {/* =================================================
                FOOTER
            ================================================= */}

            <div className="text-center text-[10px]">

              <p className="font-bold">
                Terima kasih
              </p>

              <p className="mt-1">
                Selamat berbelanja kembali
              </p>

            </div>

          </div>

        </div>

        {/* =================================================
            BUTTON
        ================================================= */}

        <div className="p-4 border-t flex gap-3">

          <button
            type="button"
            onClick={onClose}
            className="
              flex-1
              py-3
              rounded-xl
              bg-gray-100
              hover:bg-gray-200
              text-gray-700
              font-semibold
            "
          >
            Tutup
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="
              flex-1
              py-3
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              font-semibold
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <Printer size={18} />
            Cetak
          </button>

        </div>

      </div>

    </div>
  );
}
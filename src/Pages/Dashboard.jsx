import { useEffect, useState } from "react";

import { DataDashboard } from "../Components/Dashboard/DataDashboard";
import CardDashboard from "../Components/Dashboard/CardDashboard";
import SideNav from "../Components/Bar/SideNav";



import utangService from "../Services/utangServices";

import jenisService from "../Services/jenisService";
import barangService from "../Services/barangService";
import transaksiService from "../Services/transaksiService";

export default function Dashboard() {
  const [dashboardData, setDashboardData] =
    useState(DataDashboard);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const [
        jenisBarang,
        barang,
        utang,
        transaksi,
      ] = await Promise.all([
        jenisService.getAll(),
        barangService.getAll(),
        utangService.getUtang(),
        transaksiService.getAll(),
      ]);

      const result = DataDashboard.map((item) => {
        switch (item.key) {
          case "jenis_barang":
            return {
              ...item,
              total: jenisBarang.length,
            };

          case "barang":
            return {
              ...item,
              total: barang.length,
            };

          case "utang":
            return {
              ...item,
              total: utang.length,
            };

          case "uangMasuk":
            return {
              ...item,
              total: transaksi.length,
            };

          default:
            return item;
        }
      });

      setDashboardData(result);
    } catch (error) {
      console.error(
        "Error fetch dashboard:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SideNav>

        <div className="space-y-6">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-1">
              Ringkasan data aplikasi kasir.
            </p>
          </div>

          <CardDashboard
            data={dashboardData}
            loading={loading}
          />

        </div>

      </SideNav>
    </>
  );
}
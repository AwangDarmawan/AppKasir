import {
  Boxes,
  Package,
  ShoppingCart,
  DollarSign,
} from "lucide-react";

export const DataDashboard = [
  {
    key: "jenis_barang",
    title: "Total Jenis Barang",
    total: 0,
    icon: <Boxes size={34} />,
    color: "bg-blue-500",
    path: "/jenis-barang",
  },

  {
    key: "barang",
    title: "Total Barang",
    total: 0,
    icon: <Package size={34} />,
    color: "bg-emerald-500",
    path: "/barang",
  },

  {
    key: "utang",
    title: "Utang Ke Saya",
    total: 0,
    icon: <DollarSign size={34} />,
    color: "bg-orange-500",
    path: "/utang",
  },

  {
    key: "uangMasuk",
    title: "Transaksi",
    total: 0,
    icon: <ShoppingCart size={34} />,
    color: "bg-violet-500",
    path: "/detail-transaksi",
  },
];
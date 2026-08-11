import {
  LayoutDashboard,
  // UserCircle,
  BadgePercent,
  Boxes,
  Package,
  ShoppingCart,
  ReceiptText,
  Warehouse,
  DollarSignIcon,
} from "lucide-react";

export const DataSidebar = [
  {
    title: "Dashboard",
    icon: <LayoutDashboard size={20} />,
    path: "/dashboard",
  },
  // {
  //   title: "Profil",
  //   icon: <UserCircle size={20} />,
  //   path: "/profile",
  // },
  {
    title: "Jenis Barang",
    icon: <Boxes size={20} />,
    path: "/jenis-barang",
  },
  {
    title: "Barang",
    icon: <Package size={20} />,
    path: "/barang",
  },
    {
    title: "Rak Barang",
    icon: <Warehouse size={20} />,
    path: "/rak-barang",
  },
    {
    title: "Diskon Barang",
    icon: <BadgePercent size={20} />,
    path: "/diskon",
  },


  {
    title: "Utang",
    icon: <ReceiptText size={20} />,
    path: "/utang",
  },
  {
    title: "Transaksi",
    icon: <ShoppingCart size={20} />,
    path: "/detail-transaksi",
  },
 
   {
    title: "Uang Masuk",
    icon: <DollarSignIcon size={20} />,
    path: "/uang-masuk",
  },
];

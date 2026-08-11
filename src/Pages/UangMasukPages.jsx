import { useEffect, useState } from "react";
import uangMasukService from "../Services/uangMasukServices";
import Sidebar from "../Components/Bar/Sidebar";
import SideNav from "../Components/Bar/SideNav";
import UangMasuk from "../Components/UangMasuk/UangMasuk";

export default function UangMasukPages() {
    const [uangMasuk, setUangMasuk] =
  useState({});

const [loadingUangMasuk, setLoadingUangMasuk] =
  useState(false);
  
    const fetchUangMasuk = async () => {

  try {

    setLoadingUangMasuk(true);

    const result =
      await uangMasukService.getRingkasanUangMasuk();

    setUangMasuk(result);

  } catch (error) {

    console.error(
      "Error fetch uang masuk:",
      error
    );

  } finally {

    setLoadingUangMasuk(false);

  }

};
useEffect(() => {

  fetchUangMasuk();

}, []);
  return (
    <>
    <SideNav>
      <UangMasuk
  data={uangMasuk}
  loading={loadingUangMasuk}
/>
</SideNav>
    </>
  )
}

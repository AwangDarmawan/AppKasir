import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import jenisService from "../../Services/jenisService";
import rakService from "../../Services/rakService";



export default function useMasterBarang() {
  const [jenisBarang, setJenisBarang] = useState([]);
  const [rakBarang, setRakBarang] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [jenis, rak] = await Promise.all([
          jenisService.getAll(),
          rakService.getAll(),
        ]);

        setJenisBarang(jenis);
        setRakBarang(rak);
      } catch (err) {
        toast.error(err.message);
      }
    };

    loadData();
  }, []);

  return {
    jenisBarang,
    rakBarang,
  };
}
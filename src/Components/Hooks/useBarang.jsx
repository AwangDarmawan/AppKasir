// import { useEffect, useState } from "react";
// import barangService from "../../Services/barangService";


// export default function useBarang() {
//   const [barang, setBarang] = useState([]);
//   const [loadingBarang, setLoadingBarang] = useState(true);

//   useEffect(() => {
//     const fetchBarang = async () => {
//       try {
//         const data = await barangService.getAll();
//         setBarang(data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoadingBarang(false);
//       }
//     };

//     fetchBarang();
//   }, []);

//   return {
//     barang,
//     loadingBarang,
//   };
// }
import { useEffect, useState } from "react";
import barangService from "../../Services/barangService";

export default function useBarang() {
  const [barang, setBarang] = useState([]);
  const [loadingBarang, setLoadingBarang] = useState(true);

  const fetchBarang = async () => {
    try {
      setLoadingBarang(true);

      const data = await barangService.getAll();

      setBarang(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBarang(false);
    }
  };

  useEffect(() => {
    fetchBarang();
  }, []);

  return {
    barang,
    loadingBarang,
    fetchBarang,
  };
}
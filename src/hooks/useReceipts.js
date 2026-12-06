// import { useEffect, useState } from "react";
// import { receipts as receiptsData } from "../app/data/receipts";
// export const useReceipts = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   useEffect(() => {
//      setTimeout(()=>{ try {
//       setData(receiptsData);
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   },2000);}, []);
//   return {data,setData,loading,error,};
// };

import { useReceiptsContext } from "../context/ReceiptsContext";

export const useReceipts = () => {
  const { data, setData, addReceipt } = useReceiptsContext();

  return {
    data,
    setData,
    addReceipt,
    loading: false,
    error: null,
  };
};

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

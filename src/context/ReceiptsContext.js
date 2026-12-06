
import { createContext, useContext, useState } from "react";
import { receipts as initialReceipts } from "../app/data/receipts";

const ReceiptsContext = createContext(null);

export function ReceiptsProvider({ children }) {
  const [data, setData] = useState(initialReceipts);

  const addReceipt = (receipt) => {
    const newReceipt = {
      ...receipt,
      id: Date.now().toString(),
    };

    setData((previous) => [newReceipt, ...previous]);

    return newReceipt;
  };

  return (
    <ReceiptsContext.Provider value={{ data, setData, addReceipt }}>
      {children}
    </ReceiptsContext.Provider>
  );
}

export function useReceiptsContext() {
  const context = useContext(ReceiptsContext);
  if (!context) {
    throw new Error("useReceiptsContext must be used inside ReceiptsProvider");
  }
  return context;
}

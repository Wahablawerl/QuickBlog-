import { useContext } from "react";
import { AppContext } from "./coreContext";

export const useAppContext = () => {
  return useContext(AppContext);
};

export default useAppContext;

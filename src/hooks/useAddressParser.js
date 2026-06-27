import { useMemo } from "react";
import { parseAddresses } from "../utils/parser";

export function useAddressParser(text) {
  return useMemo(() => {
    return parseAddresses(text);
  }, [text]);
}
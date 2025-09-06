import { useContext } from "react";
import { TextEditorContext } from "./TextEditorContext";

// Custom hook to use the context
export const useTextEditor = () => {
  const context = useContext(TextEditorContext);
  if (context === undefined) {
    throw new Error("useTextEditor must be used within a TextEditorProvider");
  }
  return context;
};

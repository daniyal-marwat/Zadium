import { createContext } from "react";
import type { TextEditorContextType } from "./types";

// Create context for text editor functionality
export const TextEditorContext = createContext<
  TextEditorContextType | undefined
>(undefined);

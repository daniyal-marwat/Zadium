import { createContext } from "react";

// Create context for text editor functionality
interface TextEditorContextType {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  showMarkDown: boolean;
  setShowMarkDown: React.Dispatch<React.SetStateAction<boolean>>;
  selectStartRef: React.RefObject<number>;
  selectEndRef: React.RefObject<number>;
}

export const TextEditorContext = createContext<
  TextEditorContextType | undefined
>(undefined);

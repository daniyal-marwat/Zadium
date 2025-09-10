import { useRef, useState } from "react";
import { TextEditorContext } from "./TextEditorContext";

// Provider component
export const TextEditorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [text, setText] = useState("");
  const [showMarkDown, setShowMarkDown] = useState(false);
  const selectStartRef = useRef(0);
  const selectEndRef = useRef(0);

  const value = {
    text,
    setText,
    showMarkDown,
    setShowMarkDown,
    selectStartRef,
    selectEndRef,
  };

  return (
    <TextEditorContext.Provider value={value}>
      {children}
    </TextEditorContext.Provider>
  );
};

// Text Editor Context Types
export interface TextEditorContextType {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
  showMarkDown: boolean;
  setShowMarkDown: React.Dispatch<React.SetStateAction<boolean>>;
  selectStartRef: React.RefObject<number>;
  selectEndRef: React.RefObject<number>;
}

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  isBold,
  isCode,
  isItalic,
  makeBold,
  makeCode,
  makeItalic,
} from "@/helpers/textEditor/textEditor";
import { Bold, Code, Italic } from "lucide-react";
import { useEffect, useState } from "react";

export default function TextEditBar({
  text,
  setText,
  selectStart,
  selectEnd,
}: {
  text: string;
  setText: (text: string) => void;
  selectStart: number;
  selectEnd: number;
}) {
  const [format, setFormat] = useState<string[]>([]);
  const [selectedText, setSelectedText] = useState(
    text.slice(selectStart, selectEnd)
  );

  const [beforeText] = useState(text.slice(0, selectStart));
  const [afterText] = useState(text.slice(selectEnd));

  useEffect(() => {
    if (isBold(selectedText)) setFormat((prev) => [...prev, "bold"]);
    if (isItalic(selectedText)) setFormat((prev) => [...prev, "italic"]);
    if (isCode(selectedText)) setFormat((prev) => [...prev, "code"]);
  }, [selectedText]);

  function handleBold() {
    const boldText = makeBold(selectedText);
    setText(`${beforeText}${boldText}${afterText}`);
    setSelectedText(boldText);
  }

  function handleItalic() {
    const italicText = makeItalic(selectedText);
    setText(`${beforeText}${italicText}${afterText}`);
    setSelectedText(italicText);
  }

  function handleCode() {
    const codeText = makeCode(selectedText);
    setText(`${beforeText}${codeText}${afterText}`);
    setSelectedText(codeText);
  }

  return (
    <ToggleGroup
      variant="outline"
      type="multiple"
      className="bg-background"
      value={format}
      onValueChange={setFormat}
    >
      <ToggleGroupItem
        value="bold"
        aria-label="Toggle bold"
        onClick={handleBold}
      >
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="italic"
        aria-label="Toggle italic"
        onClick={handleItalic}
      >
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="code"
        aria-label="Toggle code"
        onClick={handleCode}
      >
        <Code className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

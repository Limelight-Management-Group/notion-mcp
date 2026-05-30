import type { BlockObjectRequest } from "@notionhq/client/build/src/api-endpoints.js";

const MAX_RICH_TEXT_CHARS = 1900;

function chunkText(text: string, size = MAX_RICH_TEXT_CHARS): string[] {
  const chunks: string[] = [];
  for (let index = 0; index < text.length; index += size) {
    chunks.push(text.slice(index, index + size));
  }
  return chunks.length ? chunks : [""];
}

export function textToParagraphBlocks(content: string): BlockObjectRequest[] {
  return content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .flatMap((paragraph) =>
      chunkText(paragraph).map((chunk) => ({
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{ type: "text", text: { content: chunk } }]
        }
      }))
    );
}

export function blockToPlainText(block: any): string {
  const value = block[block.type];
  if (!value) return "";

  if (Array.isArray(value.rich_text)) {
    return value.rich_text.map((part: any) => part.plain_text ?? "").join("");
  }

  if (block.type === "child_page") {
    return value.title ?? "";
  }

  if (block.type === "to_do") {
    const text = value.rich_text?.map((part: any) => part.plain_text ?? "").join("") ?? "";
    return `${value.checked ? "[x]" : "[ ]"} ${text}`;
  }

  return "";
}

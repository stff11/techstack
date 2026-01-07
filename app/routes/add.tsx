import type { ActionFunctionArgs } from "react-router";
import { v4 as uuid } from "uuid";
import type { Memory, MemoryType } from "../types/memory";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();

  const memory: Memory = {
    id: uuid(),
    title: String(formData.get("title")),
    type: formData.get("type") as MemoryType,
    tags: String(formData.get("tags"))
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    content: String(formData.get("content")),
    createdAt: new Date().toISOString().slice(0, 10),
  };
  return memory;
}

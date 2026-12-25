import { getVisible } from "@/lib/content";
import { meaningText } from "@/lib/vocab-meaning";
import { parseItemKey } from "@/lib/progress/model";

const MAX_KEYS = 60;

/** Nhãn hiển thị cho một nhúm mục (dùng cho "Hôm nay cần học"): ?keys=vocabulary:v-yama,kanji:k-nichi */
export async function GET(req: Request) {
  const keys = (new URL(req.url).searchParams.get("keys") ?? "").split(",").filter(Boolean).slice(0, MAX_KEYS);
  const wanted = keys.map(parseItemKey).filter((x) => x !== null);
  const [vocabulary, kanji, grammar] = await Promise.all([getVisible("vocabulary"), getVisible("kanji"), getVisible("grammar")]);
  const body: Record<string, { label: string; meaning: string }> = {};
  for (const { type, id } of wanted) {
    if (type === "vocabulary") {
      const r = vocabulary.find((x) => x.id === id);
      if (r) body[`${type}:${id}`] = { label: r.word, meaning: meaningText(r) };
    } else if (type === "kanji") {
      const r = kanji.find((x) => x.id === id);
      if (r) body[`${type}:${id}`] = { label: r.char, meaning: meaningText(r) };
    } else {
      const r = grammar.find((x) => x.id === id);
      if (r) body[`${type}:${id}`] = { label: r.title, meaning: r.meaning_vi };
    }
  }
  return Response.json(body, { headers: { "Cache-Control": "public, max-age=300" } });
}

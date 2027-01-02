import type { Message } from "@/types/chat";

export function resultText(m: Message) {
  const calc = m.routing?.calculator;
  if (!calc || m.status === "error" || m.stopped) return m.message;
  const conversion = calc.unitConversion ?? calc.currencyConversion;
  if (conversion) {
    const amount = "value" in conversion ? conversion.value : conversion.amount;
    return `${amount} ${conversion.from} = ${calc.result} ${conversion.to}`;
  }
  return calc.expression + " = " + calc.result;
}

export function suggestion(m: Message) {
  if (m.image || m.stopped || m.status !== "complete") return;
  if (m.routing?.calculator) return "Show the steps for " + m.routing.calculator.expression;
  if (m.message.includes("```")) return "Add tests for this code";
  if (m.routing?.sources?.length) return "Compare the sources";
  if (m.message.length > 700) return "Summarize in three points";
}

export function webUrl(value?: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol)) return url.href;
  } catch {
    return;
  }
}

export function chartRows(rows: string[][]) {
  if (rows.length < 2 || rows.length > 10) return;
  const values = rows.map(([label, value, ...extra]) => {
    const match = value?.trim().match(/^(\d+(?:\.\d+)?)\s*(%|kg|ms|s|km)?$/);
    if (!label?.trim() || extra.length || !match || !Number.isFinite(+match[1])) return;
    return { label, value: +match[1], unit: match[2] ?? "" };
  });
  if (values.some((v) => !v || v.unit !== values[0]?.unit)) return;
  const valid = values.filter((v) => v !== undefined);
  const max = Math.max(...valid.map((v) => v.value));
  if (!max) return;
  return valid.map((v) => ({ ...v, width: (v.value / max) * 100 }));
}

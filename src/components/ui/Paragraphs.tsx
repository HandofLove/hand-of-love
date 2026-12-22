export function Paragraphs({ text }: { text: string }) {
  return text.split(/\n\s*\n/).map((p, n) => <p key={n}>{p}</p>)
}

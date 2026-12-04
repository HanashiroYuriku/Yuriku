/**
 * Japanese text that only wraps after a comma (、), so a short line such as the motto never
 * breaks in the middle of a word. Each phrase is an inline-block.
 */
export function JaPhrases({ text }: { text: string }) {
  return text.split(/(?<=、)/).map((phrase, i) => (
    <span key={i} className="inline-block">
      {phrase}
    </span>
  ));
}

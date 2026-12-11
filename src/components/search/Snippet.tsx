type SnippetProps = {
  text: string;
};

type Segment = {
  text: string;
  highlighted: boolean;
};

function parseSnippet(raw: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /<b>(.*?)<\/b>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        text: raw.slice(lastIndex, match.index),
        highlighted: false,
      });
    }
    if (match[1]) {
      segments.push({
        text: match[1],
        highlighted: true,
      });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < raw.length) {
    segments.push({
      text: raw.slice(lastIndex),
      highlighted: false,
    });
  }

  return segments;
}

export function Snippet({ text }: SnippetProps) {
  const segments = parseSnippet(text);

  return (
    <p className="text-[14px] leading-[20px] text-muted-foreground line-clamp-2 break-words">
      {segments.map((seg, idx) =>
        seg.highlighted ? (
          <strong
            key={idx}
            className="font-semibold text-foreground bg-secondary px-[2px] rounded-[4px]"
          >
            {seg.text}
          </strong>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </p>
  );
}

const COLORS: Record<string, [string, string]> = {
  "phantom-trace": ["#e0fff7", "#66dfc6"],
  "ai-security-agent": ["#f5eaff", "#b69aff"],
  attendance: ["#e7f7ff", "#67c7ff"],
  "rolesense-ai": ["#edf0ff", "#929eff"],
  ghostwriter: ["#e0fff9", "#77d8e8"],
};

function colors(id: string): [string, string] {
  return COLORS[id] ?? ["#e7f7ff", "#83c7ff"];
}

export function StarDefinitions({ ids }: { ids: string[] }) {
  return (
    <>
      {ids.map((id) => {
        const [light, color] = colors(id);
        return (
          <g key={id}>
            <radialGradient id={`star-glow-${id}`}>
              <stop offset="0" stopColor={light} stopOpacity=".8" />
              <stop offset=".2" stopColor={color} stopOpacity=".5" />
              <stop offset=".55" stopColor={color} stopOpacity=".14" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`star-ray-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={light} />
              <stop offset=".5" stopColor="#ffffff" />
              <stop offset="1" stopColor={color} />
            </linearGradient>
          </g>
        );
      })}
    </>
  );
}

export function StarBody({ id }: { id: string }) {
  return (
    <>
      <circle r="29" fill={`url(#star-glow-${id})`} />
      <path d="M 0 -16 C 1.5 -5 3 -2 12 0 C 3 1.5 1.5 5 0 16 C -1.5 5 -3 2 -12 0 C -3 -2 -1.5 -5 0 -16 Z"
        fill={`url(#star-ray-${id})`} />
      <path d="M 0 -7 L 2 0 0 7 -2 0 Z" fill="#ffffff" opacity=".85" />
    </>
  );
}

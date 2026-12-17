const pieces = [
  { tone: 'red', points: '12,334 86,228 146,334' },
  { tone: 'orange', points: '90,220 214,32 152,334' },
  { tone: 'sky', points: '206,132 234,10 300,132' },
  { tone: 'blue', points: '206,146 368,146 330,193 232,193' },
  { tone: 'blue', points: '192,220 326,220 294,263 180,263' },
  { tone: 'blue', points: '170,296 332,296 376,346 158,346' },
  { tone: 'blue-2', points: '390,146 394,146 394,346 344,290 344,200' },
  { tone: 'sky', points: '404,146 484,146 518,194 404,194' },
  { tone: 'sky', points: '404,296 530,296 496,346 404,346' },
];

export default function BrandMark({ variant = 'solid', className = '', title }) {
  return (
    <svg
      className={`brand-mark brand-mark--${variant} ${className}`}
      viewBox="0 0 540 356"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      {pieces.map((p, i) => (
        <polygon key={i} className={`bm-piece bm-${p.tone}`} points={p.points} />
      ))}
    </svg>
  );
}

const COS = Math.cos(Math.PI / 6);
const U = 30;

const W = 6;
const D = 4;
const FLOORS = 2;
const H = 1.45;
const SLAB = 0.16;
const PLINTH = 0.4;
const EDGE = 0.15;
const COL = 0.13;
const TOP = PLINTH + FLOORS * H;
const GRID_X = [0, 2, 4, 6];
const GRID_Y = [0, 2, 4];

const project = (x, y, z) => [(x - y) * COS * U, ((x + y) * 0.5 - z) * U];
const pts = (list) => list.map((p) => project(...p).map((n) => n.toFixed(1)).join(',')).join(' ');

function Box({ x0, y0, z0, x1, y1, z1, className = '' }) {
  return (
    <g className={className}>
      <polygon className="f-top" points={pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon className="f-left" points={pts([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])} />
      <polygon className="f-right" points={pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])} />
    </g>
  );
}

function Line({ from, to, className }) {
  const [x1, y1] = project(...from);
  const [x2, y2] = project(...to);
  return <line className={className} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} />;
}

function Poly({ list, className }) {
  return <polyline className={className} points={pts(list)} />;
}

function IsoLabel({ at, angle, children }) {
  const [x, y] = project(...at);
  return (
    <text className="iso-label" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle})`} textAnchor="middle">
      {children}
    </text>
  );
}

const columnsByDepth = GRID_X.flatMap((x) => GRID_Y.map((y) => ({ x, y }))).sort((a, b) => a.x + a.y - (b.x + b.y));

function Floor({ k }) {
  const zb = PLINTH + k * H;
  const zc = zb + H - SLAB;
  const ground = k === 0;
  const yF = D + EDGE + 0.01;
  const xF = W + EDGE + 0.01;
  const winBottom = zb + (ground ? 0.12 : 0.32);
  const winTop = zc - 0.18;

  return (
    <g className="iso-floor" data-floor={k}>
      <g className="iso-columns">
        {columnsByDepth.map(({ x, y }) => (
          <Box key={`${x}-${y}`} className="iso-col" x0={x - COL} y0={y - COL} z0={zb} x1={x + COL} y1={y + COL} z1={zc} />
        ))}
      </g>

      <g className="iso-facade">
        <polygon className="f-left" points={pts([[-EDGE, yF, zb], [W + EDGE, yF, zb], [W + EDGE, yF, zc], [-EDGE, yF, zc]])} />
        <polygon className="f-right" points={pts([[xF, -EDGE, zb], [xF, D + EDGE, zb], [xF, D + EDGE, zc], [xF, -EDGE, zc]])} />
        {[[0, 2], [2, 4], [4, 6]].map(([a, b], i) => {
          const door = ground && i === 1;
          const x0 = a + (door ? 0.55 : 0.32);
          const x1 = b - (door ? 0.55 : 0.32);
          const z0 = door ? zb : winBottom;
          return (
            <g key={a}>
              <polygon className={door ? 'iso-door' : 'iso-glass'} points={pts([[x0, yF, z0], [x1, yF, z0], [x1, yF, winTop], [x0, yF, winTop]])} />
              <Line className="iso-mullion" from={[(x0 + x1) / 2, yF, z0]} to={[(x0 + x1) / 2, yF, winTop]} />
            </g>
          );
        })}
        {[[0, 2], [2, 4]].map(([a, b]) => (
          <g key={a}>
            <polygon className="iso-glass iso-glass-side" points={pts([[xF, a + 0.32, winBottom], [xF, b - 0.32, winBottom], [xF, b - 0.32, winTop], [xF, a + 0.32, winTop]])} />
            <Line className="iso-mullion" from={[xF, (a + b) / 2, winBottom]} to={[xF, (a + b) / 2, winTop]} />
          </g>
        ))}
      </g>

      <Box className="iso-slab" x0={-EDGE} y0={-EDGE} z0={zc} x1={W + EDGE} y1={D + EDGE} z1={zb + H} />
    </g>
  );
}

function Tree({ x, y, s = 1 }) {
  const [bx, by] = project(x, y, 0);
  const [tx, ty] = project(x, y, 1.1 * s);
  return (
    <g className="iso-tree">
      <ellipse className="tree-shadow" cx={bx} cy={by} rx={14 * s} ry={7 * s} />
      <line className="tree-trunk" x1={bx} y1={by} x2={tx} y2={ty} />
      <circle className="tree-crown" cx={tx} cy={ty - 6 * s} r={15 * s} />
    </g>
  );
}

function Crane() {
  const cx = -1.4;
  const cy = 1.2;
  const mastTop = TOP + 2.6;
  const zigzag = [];
  for (let z = 0, i = 0; z < mastTop; z += 0.5, i += 1) {
    zigzag.push([cx + (i % 2 ? 0.16 : -0.16), cy, z]);
  }
  return (
    <g className="iso-crane">
      <g className="crane-mast">
        <Line className="crane-line" from={[cx - 0.16, cy, 0]} to={[cx - 0.16, cy, mastTop]} />
        <Line className="crane-line" from={[cx + 0.16, cy, 0]} to={[cx + 0.16, cy, mastTop]} />
        <Poly className="crane-thin" list={zigzag} />
      </g>
      <g className="crane-jib">
        <Line className="crane-line" from={[cx - 2, cy, mastTop]} to={[cx + 7, cy, mastTop]} />
        <Line className="crane-thin" from={[cx, cy, mastTop + 0.9]} to={[cx + 7, cy, mastTop]} />
        <Line className="crane-thin" from={[cx, cy, mastTop + 0.9]} to={[cx - 2, cy, mastTop]} />
        <Line className="crane-line" from={[cx, cy, mastTop]} to={[cx, cy, mastTop + 0.9]} />
        <Box className="crane-weight" x0={cx - 2} y0={cy - 0.2} z0={mastTop - 0.45} x1={cx - 1.3} y1={cy + 0.2} z1={mastTop} />
        <Line className="crane-thin crane-cable" from={[cx + 4.6, cy, mastTop]} to={[cx + 4.6, cy, TOP + 0.9]} />
        <Box className="crane-load" x0={cx + 4.3} y0={cy - 0.3} z0={TOP + 0.6} x1={cx + 4.9} y1={cy + 0.3} z1={TOP + 0.9} />
      </g>
    </g>
  );
}

const ghostRings = Array.from({ length: FLOORS + 1 }, (_, i) => PLINTH + i * H);

export default function IsoBuilding() {
  const gridLines = [];
  for (let x = -2; x <= W + 2; x += 1) gridLines.push({ from: [x, -2.2, 0.001], to: [x, D + 2.2, 0.001] });
  for (let y = -2; y <= D + 2; y += 1) gridLines.push({ from: [-2.2, y, 0.001], to: [W + 2.2, y, 0.001] });

  const corners = [[-EDGE, -EDGE], [W + EDGE, -EDGE], [W + EDGE, D + EDGE], [-EDGE, D + EDGE]];
  const ring = (z) => [...corners, corners[0]].map(([x, y]) => [x, y, z]);

  return (
    <svg className="iso" viewBox="-250 -225 545 470" role="img" aria-label="A family home assembled stage by stage, from bare plot to finished house">
      <g className="iso-site">
        <Box className="iso-plate" x0={-2.4} y0={-2.4} z0={-0.3} x1={W + 2.4} y1={D + 2.4} z1={0} />
      </g>

      <g className="iso-survey">
        <g className="iso-grid">
          {gridLines.map((l, i) => (
            <Line key={i} className="grid-line" from={l.from} to={l.to} />
          ))}
        </g>
        <g className="iso-pegs">
          {corners.map(([x, y]) => {
            const [px, py] = project(x, y, 0);
            return (
              <g key={`${x}${y}`} className="iso-peg" transform={`translate(${px.toFixed(1)} ${py.toFixed(1)})`}>
                <line x1="-6" y1="0" x2="6" y2="0" />
                <line x1="0" y1="-6" x2="0" y2="6" />
                <circle r="3" />
              </g>
            );
          })}
          {[[1.2, 1], [4.6, 2.9], [3, 0.6]].map(([x, y]) => {
            const [px, py] = project(x, y, 0);
            return <circle key={`${x}${y}`} className="iso-bore" cx={px.toFixed(1)} cy={py.toFixed(1)} r="4" />;
          })}
        </g>
        <g className="iso-dims">
          <Line className="dim-line" from={[-EDGE, D + 1.4, 0]} to={[W + EDGE, D + 1.4, 0]} />
          <Line className="dim-line" from={[W + 1.4, -EDGE, 0]} to={[W + 1.4, D + EDGE, 0]} />
          <IsoLabel at={[W / 2, D + 1.9, 0]} angle={30}>18.30 m</IsoLabel>
          <IsoLabel at={[W + 1.9, D / 2, 0]} angle={-30}>12.20 m</IsoLabel>
        </g>
      </g>

      <Crane />

      <g className="iso-ghost">
        {ghostRings.map((z) => (
          <Poly key={z} className="ghost-line" list={ring(z)} />
        ))}
        {corners.map(([x, y]) => (
          <Line key={`${x}${y}`} className="ghost-line" from={[x, y, 0]} to={[x, y, TOP + 0.35]} />
        ))}
        <Poly className="ghost-line" list={ring(TOP + 0.35)} />
      </g>

      <g className="iso-foundation">
        {columnsByDepth.map(({ x, y }) => (
          <Box key={`${x}-${y}`} className="iso-footing" x0={x - 0.42} y0={y - 0.42} z0={0} x1={x + 0.42} y1={y + 0.42} z1={0.2} />
        ))}
        <Box className="iso-plinth" x0={-EDGE} y0={-EDGE} z0={0} x1={W + EDGE} y1={D + EDGE} z1={PLINTH} />
      </g>

      {Array.from({ length: FLOORS }, (_, k) => (
        <Floor key={k} k={k} />
      ))}

      <g className="iso-mep">
        <Poly className="mep mep-riser" list={[[1, D - 0.45, PLINTH], [1, D - 0.45, TOP - 0.1]]} />
        {Array.from({ length: FLOORS }, (_, k) => {
          const z = PLINTH + (k + 1) * H - SLAB - 0.2;
          const zb = PLINTH + k * H;
          return (
            <g key={k}>
              <Poly className="mep mep-duct" list={[[1, D - 0.45, z], [W - 0.45, D - 0.45, z], [W - 0.45, 0.6, z]]} />
              <Poly className="mep mep-power" list={[[W - 0.45, 1.1, zb + 0.15], [W - 0.45, 1.1, z - 0.18], [W - 0.45, D - 0.9, z - 0.18]]} />
            </g>
          );
        })}
      </g>

      <g className="iso-roof">
        <Box className="iso-parapet" x0={-EDGE} y0={-EDGE} z0={TOP} x1={W + EDGE} y1={-EDGE + 0.1} z1={TOP + 0.35} />
        <Box className="iso-parapet" x0={-EDGE} y0={-EDGE} z0={TOP} x1={-EDGE + 0.1} y1={D + EDGE} z1={TOP + 0.35} />
        <Box className="iso-headroom" x0={0.4} y0={0.3} z0={TOP} x1={2.4} y1={1.9} z1={TOP + 1.05} />
        <g className="iso-pergola">
          {[[3.4, 1], [5.4, 1], [3.4, 3.2], [5.4, 3.2]].map(([x, y]) => (
            <Box key={`${x}${y}`} className="pergola-post" x0={x - 0.07} y0={y - 0.07} z0={TOP} x1={x + 0.07} y1={y + 0.07} z1={TOP + 0.95} />
          ))}
          {[1, 1.55, 2.1, 2.65, 3.2].map((y) => (
            <Box key={y} className="pergola-slat" x0={3.2} y0={y - 0.06} z0={TOP + 0.95} x1={5.6} y1={y + 0.06} z1={TOP + 1.05} />
          ))}
        </g>
        <Box className="iso-parapet" x0={-EDGE} y0={D + EDGE - 0.1} z0={TOP} x1={W + EDGE} y1={D + EDGE} z1={TOP + 0.35} />
        <Box className="iso-parapet" x0={W + EDGE - 0.1} y0={-EDGE} z0={TOP} x1={W + EDGE} y1={D + EDGE} z1={TOP + 0.35} />
      </g>

      <g className="iso-landscape">
        <polygon className="iso-path" points={pts([[2.6, D + EDGE, 0.002], [3.4, D + EDGE, 0.002], [3.4, D + 2.4, 0.002], [2.6, D + 2.4, 0.002]])} />
        <polygon className="iso-pool-edge" points={pts([[W + 0.6, -0.2, 0.002], [W + 2.1, -0.2, 0.002], [W + 2.1, 3, 0.002], [W + 0.6, 3, 0.002]])} />
        <polygon className="iso-pool" points={pts([[W + 0.8, 0, 0.003], [W + 1.9, 0, 0.003], [W + 1.9, 2.8, 0.003], [W + 0.8, 2.8, 0.003]])} />
        <Tree x={-1.8} y={D - 0.6} s={1.15} />
        <Tree x={-1.2} y={D + 1.2} s={1.1} />
        <Tree x={1} y={D + 1.6} s={0.8} />
        <Tree x={5.2} y={D + 1.6} s={1} />
        <Tree x={W + 1.5} y={D + 1.3} s={0.9} />
      </g>
    </svg>
  );
}

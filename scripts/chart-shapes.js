/* Our own line drawings (SVG). Letters match the chart and calculator fields. */
const svg = (label, body, vb) => `<svg viewBox="${vb || "0 0 200 130"}" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${body}</svg>`;
const fill = "#e3e7ee";
const P = (d, extra) => `<path d="${d}" ${extra || ""}/>`;
const C = (x, y, r, extra) => `<circle cx="${x}" cy="${y}" r="${r}" ${extra || ""}/>`;
const dim = (d) => `<path class="dim" d="${d}" stroke="#d9252e" stroke-width="1.2"/>`;
const T = (x, y, t) => `<text x="${x}" y="${y}" fill="#d9252e" stroke="none" font-size="13" font-weight="700" text-anchor="middle">${t}</text>`;
const CL = (d) => `<path class="dim" d="${d}" stroke-dasharray="7 4" stroke-width="1" opacity="0.55"/>`;
const hex = (x, y, r) => "M" + [0, 1, 2, 3, 4, 5].map((i) => `${(x + r * Math.cos(Math.PI / 3 * i)).toFixed(1)} ${(y + r * Math.sin(Math.PI / 3 * i)).toFixed(1)}`).join(" L") + " Z";

const shapes = {
  pipe: svg("Round pipe", P("M45 25 H155 a18 40 0 0 1 0 80 H45", `fill="${fill}"`) + `<ellipse cx="45" cy="65" rx="18" ry="40" fill="#fff"/><ellipse cx="45" cy="65" rx="12" ry="30"/>` + dim("M18 25 V105 M14 25 h8 M14 105 h8") + T(9, 70, "OD") + dim("M45 95 v10") + T(68, 100, "t") + dim("M55 118 H165") + T(110, 130, "L")),
  sqpipe: svg("Square pipe", P("M30 45 L70 20 H170 V80 L130 105 H30 Z M30 45 H130 L170 20 M130 45 V105", `fill="${fill}"`) + P("M38 53 H122 V97 H38 Z", 'fill="#fff"') + dim("M30 118 H130") + T(80, 130, "A") + dim("M18 45 V105") + T(9, 80, "B")),
  sheet: svg("Sheet or plate", P("M20 70 L70 30 H185 L135 70 Z", `fill="${fill}"`) + P("M20 70 V82 H135 V70 M135 82 L185 42 V30") + dim("M20 97 H135") + T(78, 112, "W") + dim("M147 90 L193 54") + T(182, 86, "L") + T(9, 80, "t")),
  coil: svg("Coil", `<ellipse cx="70" cy="65" rx="34" ry="48" fill="${fill}"/>` + P("M70 17 H135 a34 48 0 0 1 0 96 H70") + `<ellipse cx="70" cy="65" rx="13" ry="19" fill="#fff"/><ellipse cx="70" cy="65" rx="23" ry="33"/>` + dim("M70 122 H135") + T(155, 128, "W")),
  round: svg("Round bar", P("M45 30 H165 a14 35 0 0 1 0 70 H45", `fill="${fill}"`) + `<ellipse cx="45" cy="65" rx="14" ry="35" fill="#fff"/>` + dim("M20 30 V100") + T(10, 70, "D") + dim("M55 115 H175") + T(115, 128, "L")),
  square: svg("Square bar", P("M30 40 L55 22 H175 V82 L150 100 H30 Z M30 40 H150 L175 22 M150 40 V100", `fill="${fill}"`) + dim("M30 112 H150") + T(90, 126, "A")),
  hex: svg("Hex bar", P("M50 29 H165 L183 65 L165 101 H50", `fill="${fill}"`) + P(hex(50, 65, 36).replace(/^M/, "M"), 'fill="#fff" transform="rotate(0 50 65)"') + dim("M50 34 V96") + T(66, 70, "AF")),
  flat: svg("Flat bar", P("M25 62 L55 42 H185 V62 L155 82 H25 Z M25 62 H155 L185 42 M155 62 V82", `fill="${fill}"`) + dim("M25 96 H155") + T(90, 112, "W") + T(12, 77, "t")),
  angle: svg("Angle", P("M40 15 H55 V90 H135 V105 H40 Z", `fill="${fill}"`) + P("M40 15 L75 5 H90 L55 15 M90 5 V80 L55 90 M135 90 L170 80 V95 L135 105") + dim("M25 15 V105") + T(14, 65, "A") + dim("M40 118 H135") + T(88, 130, "B") + T(68, 60, "t")),
  channel: svg("Channel", P("M45 15 H105 V30 H60 V90 H105 V105 H45 Z", `fill="${fill}"`) + P("M45 15 L80 5 H140 L105 15 M140 5 V20 L105 30 M105 90 L140 80 V95 L105 105") + dim("M28 15 V105") + T(16, 65, "H") + dim("M45 118 H105") + T(75, 130, "B") + T(72, 63, "t")),
  circle: svg("Circle blank", `<ellipse cx="100" cy="60" rx="75" ry="38" fill="${fill}"/>` + P("M25 60 v9 a75 38 0 0 0 150 0 v-9") + dim("M25 60 H175") + T(100, 52, "D") + T(188, 70, "t")),
  wire: svg("Wire", `<ellipse cx="90" cy="65" rx="62" ry="45"/><ellipse cx="96" cy="65" rx="62" ry="45"/><ellipse cx="102" cy="65" rx="62" ry="45"/>` + P("M164 65 q14 30 26 40") + T(188, 122, "D")),
};

// Flanges: section through the flange, pipe axis horizontal dashed line.
const half = (pts) => { const m = pts.map(([x, y]) => `${x} ${130 - y}`); return P("M" + pts.map((p) => p.join(" ")).join(" L") + " Z", `fill="${fill}"`) + P("M" + m.join(" L") + " Z", `fill="${fill}"`); };
const dims = dim("M34 8 V122 M30 8 h8 M30 122 h8") + T(18, 70, "OD");
const fl = (name, body) => svg(name + " flange", CL("M40 65 H190") + body + dims);
const flanges = [
  ["Slip on (SORF)", fl("Slip on raised face", half([[70, 8], [95, 8], [95, 30], [112, 36], [112, 46], [70, 46], [70, 46], [62, 46], [62, 26], [70, 26]])), "Raised face. Slides over the pipe and is welded inside and outside."],
  ["Weld neck (WNRF)", fl("Weld neck", half([[70, 8], [95, 8], [95, 28], [135, 40], [140, 46], [62, 46], [62, 26], [70, 26]])), "Long tapered hub, butt welded to the pipe. For higher pressure."],
  ["Blind (BLRF)", fl("Blind", P("M70 8 H98 V122 H70 V104 H62 V26 H70 Z", `fill="${fill}"`)), "Solid disc that closes the end of a line."],
  ["Socket weld", fl("Socket weld", half([[70, 8], [95, 8], [95, 30], [112, 36], [112, 46], [88, 46], [88, 52], [62, 52], [62, 26], [70, 26]])), "Pipe sits in a socket and is fillet welded. Small sizes."],
  ["Threaded", fl("Threaded", half([[70, 8], [95, 8], [95, 30], [112, 36], [112, 46], [62, 46], [62, 26], [70, 26]]) + P("M68 46 l4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 M68 84 l4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5")), "Screws on to a threaded pipe. No welding."],
  ["Lap joint", fl("Lap joint", half([[78, 8], [100, 8], [100, 30], [114, 36], [114, 44], [78, 44]]) + half([[62, 26], [76, 26], [76, 46], [140, 46], [140, 52], [62, 52]])), "Loose flange over a stub end, easy to line up bolts."],
  ["Table D / E (plate)", fl("Table plate", half([[82, 8], [100, 8], [100, 46], [82, 46]])), "Flat plate flange to BS 10, common for water lines."],
];
flanges.push(["Front view", svg("Flange front view", C(105, 65, 56, `fill="${fill}"`) + C(105, 65, 22, 'fill="#fff"') + CL("M147 65 A42 42 0 1 1 146.9 64") + [45, 135, 225, 315].map((a) => C((105 + 42 * Math.cos(a * Math.PI / 180)).toFixed(1), (65 + 42 * Math.sin(a * Math.PI / 180)).toFixed(1), 6, 'fill="#fff"')).join("") + dim("M35 9 V121") + T(18, 70, "OD") + T(105, 20, "PCD")), "OD is the outside diameter. PCD is the circle through the bolt hole centres."]);

// Fittings: outline with centre lines.
const F = (d) => P(d, `fill="${fill}"`);
const fittings = [
  ["90° elbow, long radius", svg("90 degree long radius elbow", F("M40 20 A105 105 0 0 1 145 125 H105 A65 65 0 0 0 40 60 Z") + CL("M30 40 H40 A85 85 0 0 1 125 125") + dim("M40 8 H125 V125") + T(82, 20, "A"), "0 0 200 135"), "Bend radius 1.5 x NB. Turns the line by 90°."],
  ["90° elbow, short radius", svg("90 degree short radius elbow", F("M60 30 A75 75 0 0 1 135 105 V118 H95 V105 A35 35 0 0 0 60 70 H47 V30 Z") + dim("M60 16 H115 V105") + T(88, 30, "A")), "Bend radius 1 x NB, for tight spaces."],
  ["45° elbow", svg("45 degree elbow", F("M30 55 H70 A95 95 0 0 1 137 83 L165 111 L137 139 L109 111 A55 55 0 0 0 70 95 H30 Z") + CL("M30 75 H70 A75 75 0 0 1 151 125") + dim("M30 40 H101 L151 90") + T(68, 34, "B"), "0 0 200 145"), "Turns the line by 45°."],
  ["180° return bend", svg("180 degree return", F("M30 15 H95 A50 50 0 0 1 95 115 H30 V85 H95 A20 20 0 0 0 95 45 H30 Z") + CL("M20 30 H95 A35 35 0 0 1 95 100 H20") + dim("M162 30 V100") + T(174, 70, "O")), "Reverses the flow. O is centre to centre."],
  ["Reducing elbow", svg("Reducing elbow", F("M40 15 A110 110 0 0 1 150 125 H122 A82 82 0 0 0 40 65 Z") + dim("M25 15 V65") + T(14, 45, "D1") + T(136, 132, "D2"), "0 0 200 136"), "Changes direction and size together."],
  ["Equal tee", svg("Equal tee", F("M25 70 H75 V25 H125 V70 H175 V112 H25 Z") + CL("M15 91 H185 M100 15 V91") + dim("M100 124 H175") + T(140, 122, "C") + dim("M60 25 V91") + T(48, 56, "C")), "Three equal ends for a branch."],
  ["Reducing tee", svg("Reducing tee", F("M25 70 H85 V25 H115 V70 H175 V112 H25 Z") + CL("M15 91 H185 M100 15 V91")), "Branch is smaller than the run."],
  ["Cross", svg("Cross", F("M25 50 H80 V8 H120 V50 H175 V86 H120 V128 H80 V86 H25 Z") + CL("M15 68 H185 M100 2 V134"), "0 0 200 136"), "Four ends, two branches."],
  ["Concentric reducer", svg("Concentric reducer", F("M35 20 H70 L125 40 H165 V90 H125 L70 110 H35 Z") + CL("M20 65 H180") + dim("M35 122 H165") + T(100, 134, "H"), "0 0 200 138"), "Changes size on one centre line."],
  ["Eccentric reducer", svg("Eccentric reducer", F("M35 30 H70 L125 60 H165 V105 H70 H35 Z") + dim("M35 118 H165") + T(100, 132, "H"), "0 0 200 138"), "One side stays flat, to avoid trapped air or liquid."],
  ["End cap", svg("End cap", F("M50 25 H100 C155 30 155 100 100 105 H50 Z") + CL("M35 65 H170") + dim("M50 118 H141") + T(95, 130, "E")), "Closes the end of a pipe."],
  ["Stub end", svg("Stub end", F("M40 40 H145 V15 H160 V115 H145 V90 H40 Z") + CL("M25 65 H180"), "0 0 200 136"), "Butt welded to pipe and used with a lap joint flange."],
];
module.exports = Object.assign(shapes, { flanges, fittings });

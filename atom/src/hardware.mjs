// Orthographic assembly of machined, glass and luminous layers.
// Coordinates in the horizontal plane project onto slopes of +/- 1/2.
import { readFileSync } from 'node:fs';

const assets = new URL('./static/assets/', import.meta.url);
export function hardware(day) {
  const mark = readFileSync(new URL(day ? 'atom-light.svg' : 'atom.svg', assets), 'utf8')
    .split('</title>')[1]
    .split('</svg>')[0];
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const gradient = (id, stops, coords = 'x2="1" y2="0"', kind = 'linear') => {
    const colors = stops
      .map(
        ([offset, color, alpha = 1]) =>
          `<stop offset="${offset}" stop-color="#${color}" stop-opacity="${alpha}"/>`,
      )
      .join('');
    return `<${kind}Gradient id="${id}" ${coords}>${colors}</${kind}Gradient>`;
  };

  const edge = day
    ? [
        [0, '93a5ac'],
        [0.013, 'e2ebec'],
        [0.037, 'f7fbfb'],
        [0.14, 'e5edee'],
        [0.38, 'c5d2d7'],
        [0.468, 'd9e3e5'],
        [0.491, 'ffffff'],
        [0.504, 'dbe6e8'],
        [0.53, 'a3b6be'],
        [0.56, '92a8b1'],
        [0.934, 'b7c8ce'],
        [0.98, 'dfe9eb'],
        [1, '869da6'],
      ]
    : [
        [0, '38433f'],
        [0.01, '171e1d'],
        [0.034, '2a322e'],
        [0.12, '202523'],
        [0.31, '121515'],
        [0.45, '111313'],
        [0.478, '1e2623'],
        [0.49, '46554f'],
        [0.497, '323a37'],
        [0.51, '171d1a'],
        [0.524, '0f1111'],
        [0.55, '080a0a'],
        [0.85, '0e1212'],
        [0.965, '1b2420'],
        [0.988, '37453f'],
        [1, '111815'],
      ];
  const glass = day
    ? [
        [0, '036b59'],
        [0.008, 'bffff0'],
        [0.023, '36bc9e'],
        [0.087, '00866e'],
        [0.225, '39c19f'],
        [0.355, '50dbb4'],
        [0.43, '0bb48e'],
        [0.482, '42dfbb'],
        [0.498, 'befff0'],
        [0.515, '009c7e'],
        [0.542, '006a5b'],
        [0.65, '008271'],
        [0.93, '25bea0'],
        [0.98, '91f3d9'],
        [1, '008471'],
      ]
    : [
        [0, '085d42'],
        [0.007, 'd4ffef'],
        [0.011, '62ffc3'],
        [0.03, '008753'],
        [0.055, '54fca5'],
        [0.12, '008450'],
        [0.26, '11f19c'],
        [0.36, '04885e'],
        [0.43, '10c989'],
        [0.48, '42ffbf'],
        [0.49, 'bcffdf'],
        [0.502, '00d883'],
        [0.514, '049e70'],
        [0.528, '013e2a'],
        [0.54, '028b5d'],
        [0.59, '17d496'],
        [0.76, '00754d'],
        [0.91, '16e28b'],
        [0.96, '00965c'],
        [0.98, '58ffb4'],
        [0.994, 'a0ffcf'],
        [1, '04714c'],
      ];
  const defs = [
    gradient('edge', edge),
    gradient('glass', glass),
    gradient(
      'lid',
      day
        ? [
            [0, 'dce8eb'],
            [0.28, 'ffffff'],
            [0.65, 'f1f6f7'],
            [1, 'cbdade'],
          ]
        : [
            [0, '55615c'],
            [0.2, '343d39'],
            [0.55, '1c2320'],
            [0.84, '101513'],
            [1, '060907'],
          ],
      'x1=".19" y1="0" x2=".8" y2=".92"',
    ),
    gradient(
      'edgeLight',
      day
        ? [
            [0, '82979d'],
            [0.18, 'c0d0d5'],
            [0.47, 'a8b9bc'],
            [0.5, 'faffff'],
            [0.64, 'b1c3c7'],
            [1, '8ea1ac'],
          ]
        : [
            [0, 'b9c9c4'],
            [0.16, '68746e'],
            [0.46, '424a45'],
            [0.5, 'b5c3b9'],
            [0.58, '35403a'],
            [0.9, '46524d'],
            [1, '96a8a0'],
          ],
    ),
    gradient(
      'ice',
      day
        ? [
            [0, '8ffbe1'],
            [0.12, '30cfb1'],
            [0.48, '008770'],
            [0.63, '00896c'],
            [0.88, '46d4b2'],
            [1, 'beffec'],
          ]
        : [
            [0, '1a956a'],
            [0.1, '40ffb0'],
            [0.31, '03482e'],
            [0.62, '063629'],
            [0.83, '0a905d'],
            [0.995, '72ffd1'],
          ],
      'x1=".2" y1=".1" x2=".8" y2=".9"',
    ),
    gradient(
      'mist',
      day
        ? [
            [0, 'b5ede3', 0.52],
            [1, 'd8f6f0', 0],
          ]
        : [
            [0, '12ee95', 0.38],
            [0.53, '02c97c', 0.16],
            [1, '03ac63', 0],
          ],
      '',
      'radial',
    ),
    gradient(
      'fade',
      [
        [0, 'ffffff'],
        [0.65, 'ffffff'],
        [1, 'ffffff', 0],
      ],
      '',
      'radial',
    ),
    ...[3, 7, 16].map(
      (r) =>
        `<filter id="blur${r}" x="-80%" y="-100%" width="260%" height="300%"><feGaussianBlur stdDeviation="${r}"/></filter>`,
    ),
  ].join('');
  const front = 'M-220 0 Q-220 6 -208 12 L-24 104 Q0 116 24 104 L208 12 Q220 6 220 0';
  const tile = front + ' Q220 -6 208 -12 L24 -104 Q0 -116 -24 -104 L-208 -12 Q-220 -6 -220 0Z';
  const sides = (h) =>
    `${front}v${h} q0 6 -12 12 l-184 92 q-24 12 -48 0 l-184 -92 q-12 -6 -12 -12Z`;
  const line = (d, stroke, width = 1, alpha = 1, attr = '') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${width}" opacity="${alpha}" fill="none" ${attr}/>`;
  const fill = (d, color, attr = '') => `<path d="${d}" fill="${color}" ${attr}/>`;
  const group = (transform, body, attr = '') =>
    `<g transform="${transform}" ${attr}>${body}</g>`;
  const blur = (n) => `filter="url(#blur${n})"`;
  const move = (y) => `translate(0 ${y})`;
  const contour = (y, color, width, alpha = 1, filter = '') =>
    group(move(y), line(front, color, width, alpha, filter));
  const dot = (x, y, r, color, alpha = 1) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${alpha}"/>`;

  // The traces follow the same projection as the chassis.
  function board() {
    const grid = repeat(23, (i) =>
      line(
        'M-545 ' + (i * 26 - 560) + 'l1090 545 M545 ' + (i * 26 - 560) + 'l-1090 545',
        day ? '#789ba4' : '#7d9b8d',
        0.65,
        day ? 0.25 : 0.17,
      ),
    );
    let paths = '';
    for (const side of [-1, 1]) {
      for (const dir of [-1, 1]) {
        const traces = repeat(9, (i) => {
          const x = 52 + i * 18,
            y = 116 - x / 2;
          const travel = (dir < 0 ? 120 : 34) + Math.floor(i / 3) * 18;
          const bend = 46 + (i % 3) * 9;
          const active = i % 3 === 1;
          const d = `M${x} ${y}l${travel} ${travel / 2}h${bend}l220 110`;
          const ink = active ? (day ? '#009c7d' : '#16cc8e') : day ? '#7ea3a4' : '#679d86';
          const trace = line(d, ink, active ? 1.35 : 0.85, active ? 0.7 : 0.35);
          if (!active) return trace;
          const tx = x + travel + bend,
            ty = y + travel / 2;
          return trace + dot(tx, ty, 4, ink) + dot(tx, ty, 2, day ? '#ecfffb' : '#aeffdf');
        });
        paths += group(`scale(${side} ${dir})`, traces);
      }
    }
    return (
      '<mask id="field"><ellipse rx="465" ry="335" fill="url(#fade)"/></mask><g mask="url(#field)">' +
      grid +
      paths +
      '</g>'
    );
  }
  function housing(top) {
    const h = top ? 50 : 58;
    const bevel = group(
      move(h),
      fill(tile, day ? '#a1b6bb' : '#060907') + line(tile, day ? '#93adb4' : '#40564a', 1),
    );
    let part =
      bevel + fill(sides(h), 'url(#edge)') + contour(h - 1, day ? '#ffffff' : '#77877f', 0.7, 0.45);
    part +=
      contour(4, day ? '#758d96' : '#050706', 2) + contour(5, day ? '#ffffff' : '#99a9a0', 0.7, 0.55);
    part +=
      contour(h - 5, day ? '#869da5' : '#040404', 2) + contour(h - 4, day ? '#faffff' : '#61716a', 0.6);
    // Recessed parallel slots on the machined edge.
    const grooves = repeat(30, (i) => {
      const x = 37 + i * 5.45;
      return (
        line('M' + x + ' 11v' + (h - 22), day ? '#506870' : '#040806', 3.3) +
        line('M' + (x + 1.6) + ' 11v' + (h - 22), day ? '#ffffff' : '#83998b', 0.65, 0.64)
      );
    });
    part += group('matrix(1 -.5 0 1 0 116)', grooves);
    part += group(
      'matrix(1 .5 0 1 0 116)',
      repeat(4, (i) => {
        const x = -185 + i * 13;
        return (
          dot(x, h * 0.48, 4.2, day ? '#526b72' : '#030504') +
          group(
            'translate(' + x + ' ' + h * 0.48 + ')',
            dot(0, 0, 6, '#00ffa1'),
            blur(3) + ' opacity=".44"',
          ) +
          dot(x, h * 0.48, 2.4, i === 3 ? '#00a46e' : '#55ffb4')
        );
      }) +
        repeat(11, (i) =>
          line('M' + (-96 + i * 5) + ' 17v' + (h - 34), day ? '#758d96' : '#050706', 2.2),
        ),
    );
    part += fill(tile, 'url(#lid)') + line(tile, 'url(#edgeLight)', 1.45);
    part +=
      group('scale(.964)', line(tile, day ? '#abbfc5' : '#080d0a', 1.2)) +
      group('scale(.957)', line(tile, day ? '#ffffff' : '#77857d', 0.65, 0.56));
    if (top) {
      part += group(
        'scale(.865)',
        line(tile, day ? '#7e9398' : '#83928b', 0.5, 0.42, 'stroke-dasharray="2 4"'),
      );
      const points = [
        [-183, 0],
        [183, 0],
        [0, -91],
        [0, 91],
      ];
      part += points
        .map(([x, y]) =>
          group(
            'translate(' + x + ' ' + y + ') scale(1 .5)',
            dot(0, 0, 4.4, day ? '#ffffff' : '#707e76') +
              dot(0, -1, 4.1, day ? '#627d85' : '#0c100e') +
              dot(0, -1, 2.6, day ? '#c9d6d9' : '#303932') +
              line('M-2 -1h4', day ? '#678087' : '#090a09', 1),
          ),
        )
        .join('');
      part += '<ellipse rx="142" ry="75" fill="url(#mist)" opacity=".21"/>';
      part += group('scale(.43 .238)', mark);
      part +=
        contour(h - 1, day ? '#009575' : '#09ed98', 9, day ? 0.12 : 0.29, blur(7)) +
        contour(h, day ? '#01a988' : '#73ffbc', 1.45, 0.85);
    } else {
      part += group(
        'scale(.93)',
        fill(tile, day ? '#afd9d3' : '#00452c') + line(tile, day ? '#008975' : '#26ff9e', 2),
      );
    }
    return part;
  }
  function core() {
    let block = group(
      move(39),
      fill(tile, day ? '#007460' : '#0be28d') + line(tile, day ? '#007460' : '#44ffac', 3),
    );
    block += fill(sides(39), 'url(#glass)');
    block += repeat(8, (i) => contour(i * 4 + 3, '#dafff6', 0.7, 0.17));
    block += contour(38, '#a8ffd7', 2) + contour(34, '#003b20', 1) + contour(32, '#6cfbb9', 0.8);
    block += fill(tile, 'url(#ice)') + line(tile, '#acffdb', 2.4);
    block +=
      group('scale(.965)', line(tile, '#52ffa9', 1.6)) +
      group('scale(.9)', line(tile, '#abffe0', 1, 0.65));
    block +=
      contour(0, '#2aff92', 11, day ? 0.14 : 0.24, blur(7)) +
      contour(0, '#d7ffe9', 1.6) +
      contour(36, '#16ffa2', 9, day ? 0.09 : 0.31, blur(7));
    return block;
  }
  const scene =
    group(move(110), board()) +
    '<ellipse cy="28" rx="340" ry="244" fill="url(#mist)" opacity=".55"/>' +
    group(
      move(136),
      fill(tile, day ? '#53777f' : '#000'),
      blur(16) + ' opacity="' + (day ? 0.38 : 0.88) + '"',
    ) +
    group(move(72), housing(false)) +
    group(move(63), fill(tile, day ? '#45cab2' : '#04da82'), blur(16) + ' opacity=".36"') +
    group(move(42), fill(tile, day ? '#00625a' : '#001c16'), blur(7) + ' opacity=".79"') +
    group(move(-18), core()) +
    group(move(-55), fill(tile, day ? '#044c43' : '#000e0a'), blur(16) + ' opacity=".85"') +
    group(move(-122), housing(true));
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 720"><defs>' +
    defs +
    '</defs>' +
    group('translate(480 357)', scene) +
    '</svg>'
  );
}

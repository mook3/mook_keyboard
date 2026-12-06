// Ergogen footprint: Elite-C pinout MCU (0xCB Helios, Elite-C, Elite-Pi, ...)
//
// Generated from the `0xcb:helios` footprint in github.com/0xCB-dev/0xCB-Helios
// (rev1.0, CERN OHL V2 S). Pad positions, pad numbering and board outline are
// taken from that footprint. Only the through-hole socket pads are used (no
// castellated pads, no RGB_5V / USB D+/D- test pads).
//
// Geometry (original Helios coordinates below; the footprint is shifted in y
// by the `center` param so the reference point is centered)
// Geometry (datasheet view, USB end at the top, MCU facing AWAY from the PCB):
//   - Left column:   pads 1..13,  x = -7.62, y = -16.51 .. 13.97 (2.54 pitch)
//   - Bottom row:    pads 14..18, y = 13.97, x = -5.08 .. 5.08  (2.54 pitch)
//   - Right column:  pads 31..19, x = +7.62, y = -16.51 .. 13.97 (pad 31 is top right)
//   - Row spacing 15.24 mm (0.6"), board body 18.4 x 33.33 mm
//
// Pad number -> Helios net (RP2040 GPIO) -> param name
//    1 GP10   2 GP0 (TX)  3 GP1 (RX)  4 GND   5 GND   6 GP2 (SDA)  7 GP3 (SCL)
//    8 GP4    9 GP5      10 GP6      11 GP7  12 GP8  13 GP9
//   14 GP12  15 GP13     16 GP14     17 GP15 18 GP16
//   19 GP21 (CS)  20 GP23 (SDO)  21 GP20 (SDI)  22 GP22 (SCK)
//   23 GP26 (A0)  24 GP27 (A1)   25 GP28 (A2)   26 GP29 (A3)
//   27 VCC (3V3)  28 RST         29 GND         30 RAW         31 GP11
//
// Pads 4/5 and 29 are GND; the Pro Micro compatible subset is pads 2-13
// (left) and 19-30 (right). Pads 1, 14-18 and 31 are the Elite-C extras.
//
// Params:
//    side: default is F
//      the side on which to place the footprint (silkscreen), F or B
//    reverse_mount: default is false (MCU facing away from the PCB)
//      if true the MCU is mounted face down (facing the PCB), so the pad
//      layout is mirrored horizontally (RAW ends up top-left).
//    include_labels: default is true
//      show net names as silkscreen labels next to each pad
//    include_outline: default is true
//      show the MCU board outline on the silkscreen
//    center: default is 'outline'
//      which point sits on the Ergogen reference point. 'outline' centers the
//      18.4 x 33.33 mm board outline (pads then sit 0.155 mm off-center in y),
//      'pads' centers the pad grid (y midpoint of the 13-pad columns) instead.
//    reset_hole: default is false
//      add an unplated hole over the Helios reset button (SW1, 1.9 x 2.8 mm SMD,
//      front side of the Helios, 4.885 mm right of and 10.6 mm below the Helios
//      pinout origin in datasheet view) so it can be pressed through the PCB
//      when the MCU is mounted face down. Only useful with reverse_mount: true.
//    reset_hole_diameter: default is 2.0
//    reset_hole_x, reset_hole_y: default is 0, 0 (use the built-in Helios SW1 position)
//      hole center offset from the footprint origin, in the footprint's final
//      frame (after the `center` shift and the reverse_mount mirror, y pointing
//      down the page like KiCad). Lets the config own the numbers, e.g.
//      reset_hole_x: mcu_reset_dx, reset_hole_y: mcu_reset_dy, so a case cutout
//      can use the same units. The built-in value for reverse_mount: true and
//      center: outline is -4.885, 11.715. Units work here; arrays do not.
//    pad_size: default is 1.7, pad_drill: default is 1.0
//    GP0..GP16, GP20..GP23, GP26..GP29, RAW, GND, RST, VCC:
//      nets for each pin. Use the same names as the Helios pinout. GP2/GP3
//      etc. can be assigned any net, e.g. `GP2: {type: net, value: col1}`.
//    GPxx_label etc: default '' (uses net name). Overrides the silk label.
//    mcu_3dmodel_filename / _xyz_offset / _xyz_rotation / _xyz_scale:
//      optional KiCad 3D model reference (same semantics as ceoloide footprints)
//
// Usage (ceoloide-style, KiCad 8):
//   meta:
//     engine: 4.1.0
//   pcbs:
//     my_board:
//       template: kicad8
//       footprints:
//         mcu:
//           what: custom/mcu_elite_c_helios      # path to this file's folder
//           where: ...
//           params:
//             reverse_mount: true
//             GP2: P2
//             ...
 
module.exports = {
  params: {
    designator: 'MCU',
    side: 'F',
    reverse_mount: false,
    include_labels: true,
    include_outline: true,
    center: 'outline',
    reset_hole: false,
    reset_hole_diameter: 2.0,
    reset_hole_x: 0,
    reset_hole_y: 0,
    pad_size: 1.7,
    pad_drill: 1.0,
 
    mcu_3dmodel_filename: '',
    mcu_3dmodel_xyz_offset: [0, 0, 0],
    mcu_3dmodel_xyz_rotation: [0, 0, 0],
    mcu_3dmodel_xyz_scale: [1, 1, 1],
 
    // Left column, top to bottom (pads 1..13)
    GP10: { type: 'net', value: 'GP10' },
    GP0: { type: 'net', value: 'GP0' },
    GP1: { type: 'net', value: 'GP1' },
    GND: { type: 'net', value: 'GND' },
    GP2: { type: 'net', value: 'GP2' },
    GP3: { type: 'net', value: 'GP3' },
    GP4: { type: 'net', value: 'GP4' },
    GP5: { type: 'net', value: 'GP5' },
    GP6: { type: 'net', value: 'GP6' },
    GP7: { type: 'net', value: 'GP7' },
    GP8: { type: 'net', value: 'GP8' },
    GP9: { type: 'net', value: 'GP9' },
 
    // Bottom row, left to right (pads 14..18)
    GP12: { type: 'net', value: 'GP12' },
    GP13: { type: 'net', value: 'GP13' },
    GP14: { type: 'net', value: 'GP14' },
    GP15: { type: 'net', value: 'GP15' },
    GP16: { type: 'net', value: 'GP16' },
 
    // Right column, bottom to top (pads 19..31)
    GP21: { type: 'net', value: 'GP21' },
    GP23: { type: 'net', value: 'GP23' },
    GP20: { type: 'net', value: 'GP20' },
    GP22: { type: 'net', value: 'GP22' },
    GP26: { type: 'net', value: 'GP26' },
    GP27: { type: 'net', value: 'GP27' },
    GP28: { type: 'net', value: 'GP28' },
    GP29: { type: 'net', value: 'GP29' },
    VCC: { type: 'net', value: 'VCC' },
    RST: { type: 'net', value: 'RST' },
    RAW: { type: 'net', value: 'RAW' },
    GP11: { type: 'net', value: 'GP11' },
 
    GP10_label: '', GP0_label: '', GP1_label: '', GND_label: '',
    GP2_label: '', GP3_label: '', GP4_label: '', GP5_label: '',
    GP6_label: '', GP7_label: '', GP8_label: '', GP9_label: '',
    GP12_label: '', GP13_label: '', GP14_label: '', GP15_label: '', GP16_label: '',
    GP21_label: '', GP23_label: '', GP20_label: '', GP22_label: '',
    GP26_label: '', GP27_label: '', GP28_label: '', GP29_label: '',
    VCC_label: '', RST_label: '', RAW_label: '', GP11_label: '',
  },
  body: p => {
    // Mirror horizontally when the MCU is mounted face down (reverse_mount)
    // or when the footprint is on the back side, but not both.
    const mirror = (p.side == 'B') !== (p.reverse_mount === true);
    const sx = mirror ? -1 : 1;
    // Helios outline spans y -17.78..15.55 (center -1.115), pad grid spans
    // -16.51..13.97 (center -1.27). Shift so the chosen center is at y = 0.
    const dy = p.center == 'pads' ? 1.27 : 1.115;
    const silk = `${p.side}.SilkS`;
    const fab = `${p.side}.Fab`;
    const crtyd = `${p.side}.CrtYd`;
    const txt_mirror = p.side == 'B' ? ' (justify mirror)' : '';
 
    // [pad number, x, y, param name]. Coordinates are from the Helios footprint.
    const pads = [
      // Left column
      [1, -7.62, -16.51, 'GP10'],
      [2, -7.62, -13.97, 'GP0'],
      [3, -7.62, -11.43, 'GP1'],
      [4, -7.62, -8.89, 'GND'],
      [5, -7.62, -6.35, 'GND'],
      [6, -7.62, -3.81, 'GP2'],
      [7, -7.62, -1.27, 'GP3'],
      [8, -7.62, 1.27, 'GP4'],
      [9, -7.62, 3.81, 'GP5'],
      [10, -7.62, 6.35, 'GP6'],
      [11, -7.62, 8.89, 'GP7'],
      [12, -7.62, 11.43, 'GP8'],
      [13, -7.62, 13.97, 'GP9'],
      // Bottom row
      [14, -5.08, 13.97, 'GP12'],
      [15, -2.54, 13.97, 'GP13'],
      [16, 0, 13.97, 'GP14'],
      [17, 2.54, 13.97, 'GP15'],
      [18, 5.08, 13.97, 'GP16'],
      // Right column (bottom to top)
      [19, 7.62, 13.97, 'GP21'],
      [20, 7.62, 11.43, 'GP23'],
      [21, 7.62, 8.89, 'GP20'],
      [22, 7.62, 6.35, 'GP22'],
      [23, 7.62, 3.81, 'GP26'],
      [24, 7.62, 1.27, 'GP27'],
      [25, 7.62, -1.27, 'GP28'],
      [26, 7.62, -3.81, 'GP29'],
      [27, 7.62, -6.35, 'VCC'],
      [28, 7.62, -8.89, 'RST'],
      [29, 7.62, -11.43, 'GND'],
      [30, 7.62, -13.97, 'RAW'],
      [31, 7.62, -16.51, 'GP11'],
    ];
 
    // Both GND pads (4/5/29) share the GND param, so labels default to the net name.
    const label_for = (name) => {
      const override = p[`${name}_label`];
      if (override !== undefined && override !== '') return override;
      const net = p[name];
      return (net && net.name) ? net.name : name;
    };
 
    const xy = (x, y) => p.eaxy(sx * x, y);
 
    let out = `
  (footprint "ceoloide:mcu_elite_c_helios"
    (layer "${p.side}.Cu")
    ${p.at /* parametric position from ergogen */}
    (property "Reference" "${p.ref}"
      (at 0 -19.5 ${p.r})
      (layer "${silk}")
      ${p.ref_hide}
      (effects (font (size 1 1) (thickness 0.15))${txt_mirror})
    )
    (attr through_hole)
`;
 
    // Pads
    for (const [num, x, y, name] of pads) {
      out += `    (pad "${num}" thru_hole ${num == 1 ? 'rect' : 'circle'} (at ${sx * x} ${y + dy} ${p.r}) (size ${p.pad_size} ${p.pad_size}) (drill ${p.pad_drill}) (layers "*.Cu" "*.Mask") ${p[name].str})\n`;
    }
 
    // Unplated access hole over the Helios reset button (SW1)
    if (p.reset_hole) {
      const custom = p.reset_hole_x != 0 || p.reset_hole_y != 0;
      const rx = custom ? p.reset_hole_x : sx * 4.885;
      const ry = custom ? p.reset_hole_y : 10.6 + dy;
      const d = p.reset_hole_diameter;
      out += `    (pad "" np_thru_hole circle (at ${rx} ${ry} ${p.r}) (size ${d} ${d}) (drill ${d}) (layers "F&B.Cu" "*.Mask"))\n`;
      out += `    (fp_circle (center ${rx} ${ry}) (end ${rx + d / 2 + 0.3} ${ry}) (stroke (width 0.12) (type solid)) (fill none) (layer "${silk}"))\n`;
      if (p.include_labels) {
        out += `    (fp_text user "BTN" (at ${rx} ${ry - d / 2 - 1} ${p.r}) (layer "${silk}")\n      (effects (font (size 0.7 0.7) (thickness 0.1))${txt_mirror})\n    )\n`;
      }
    }
 
    // Outline + USB marker (from Helios Edge.Cuts: x +-9.2, y -17.78 .. 15.55, r = 1)
    if (p.include_outline) {
      const w = (x1, y1, x2, y2, layer, width) =>
        `    (fp_line (start ${x1} ${y1}) (end ${x2} ${y2}) (stroke (width ${width}) (type solid)) (layer "${layer}"))\n`;
      const L = -9.2, R = 9.2, T = -17.78 + dy, B = 15.55 + dy;
      out += w(L, T + 1, L, B - 1, silk, 0.15);
      out += w(R, T + 1, R, B - 1, silk, 0.15);
      out += w(L + 1, B, R - 1, B, silk, 0.15);
      out += w(L + 1, T, R - 1, T, silk, 0.15);
      // USB-C end marker: thick line along the USB edge
      out += w(-4.5, T - 0.2, 4.5, T - 0.2, silk, 0.4);
      // Courtyard
      out += `    (fp_rect (start ${L - 0.25} ${T - 0.25}) (end ${R + 0.25} ${B + 0.25}) (stroke (width 0.05) (type solid)) (fill none) (layer "${crtyd}"))\n`;
      // Fab outline
      out += `    (fp_rect (start ${L} ${T}) (end ${R} ${B}) (stroke (width 0.1) (type solid)) (fill none) (layer "${fab}"))\n`;
    }
 
    // Labels
    if (p.include_labels) {
      for (const [num, x, y, name] of pads) {
        const lx = sx * x;
        // Place the label inside the board, next to the pad
        let tx, ty, rot;
        if (y > 13 && Math.abs(x) < 6) {
          // bottom row: label above the pad
          tx = lx; ty = y + dy - 2; rot = 90;
        } else {
          tx = lx + (x < 0 ? 1 : -1) * sx * 2.4;
          ty = y + dy; rot = 0;
        }
        out += `    (fp_text user "${label_for(name)}" (at ${tx} ${ty} ${rot}) (layer "${silk}")\n      (effects (font (size 0.7 0.7) (thickness 0.1))${txt_mirror})\n    )\n`;
      }
      out += `    (fp_text user "USB" (at 0 ${-15.3 + dy} ${p.r}) (layer "${silk}")\n      (effects (font (size 0.8 0.8) (thickness 0.12))${txt_mirror})\n    )\n`;
    }
 
    // Optional 3D model
    if (p.mcu_3dmodel_filename) {
      const o = p.mcu_3dmodel_xyz_offset, r = p.mcu_3dmodel_xyz_rotation, s = p.mcu_3dmodel_xyz_scale;
      out += `    (model "${p.mcu_3dmodel_filename}"
      (offset (xyz ${o[0]} ${o[1]} ${o[2]}))
      (scale (xyz ${s[0]} ${s[1]} ${s[2]}))
      (rotate (xyz ${r[0]} ${r[1]} ${r[2]}))
    )\n`;
    }
 
    out += '  )\n';
    return out;
  },
};
 

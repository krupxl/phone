# QWERTY Flip: Engineering Brief

The design input for the engineering team. `README.md` says what the phone is and why; this says how it could be built, half by half, down to the screws.

**How to read the numbers.** Outside dimensions and positions come straight from the 3D model (`model.html`) and are fixed design intent. Everything inside the shell (thicknesses, part sizes, screw counts, signal lists) is a first estimate for the team to verify against supplier datasheets, CAD and prototypes. Estimates are marked *(est.)*. Nothing here replaces CAD, PCB layout or tolerance analysis.

**Open variable: the chip.** The main chip (with its power management chip and modem) is either a MediaTek Dimensity 8500 class or a current Qualcomm Snapdragon 8s class part. The choice waits on the software decision. This brief is written so either fits; where they differ, both are noted.

Positions are given as millimetres **from the hinge** along the length of each half, and **from the centre line** across the width.

---

## 1. Overall

| | |
|---|---|
| Width | 72 mm |
| Each half | 86.4 × 72 × 7.5 mm, exactly 6:5 |
| Closed | 90 × 72 × 17 mm (two halves, 1.6 mm gap, spine 3.5 mm proud of the hinge end) |
| Open flat | 173 × 72 mm, 12:5 |
| Corners | 1.4 mm edge bevel all round; outer corners 6.2 mm radius at the far ends, 1.6 mm at the hinge end. Every corner radius (body, glass, display, door, keys, buttons, ports) is a **G2 continuous-curvature corner**, not a plain arc: a clothoid lead-in from each straight edge, curvature rising evenly from zero to 1/r, then the arc. 60% smoothing (27° of each 90° turn in the lead-ins), so a corner starts about 1.5 r from its vertex; the stated radius is the tightest point. Where a part is too small for full smoothing (pill-ended buttons and ports), smoothing reduces first |
| Material | Bead-blasted 6000-series aluminium, anodised (clear, or dyed for colours) |
| Weight | About 195 to 215 g *(est.)*, unconstrained by design |

**Split of contents (bottom-heavy by design):**

- **Keyboard half:** keyboard, battery, a small USB-C / speaker / charging sub-board, edge controls (silent switch, connection switch, power button, zoom slider), two microphones, base speaker.
- **Screen half:** display, main board (chip, memory, storage, modem, radios), card reader, rear and front cameras, flash, earpiece, haptic actuator, sensors, two microphones.

---

## 2. Construction

Each half is a **machined aluminium unibody** (one block per half: walls, deck or back, and internal ribs and bosses in one part).

- **Keyboard half:** unibody with the keyboard deck on the inside face and an **open back**, closed by the battery door. It assembles **from the back**: keycaps and mechanism go in from behind the deck (as a laptop top case), then the internals, then the battery and door. Everything is reachable through the door.
- **Screen half:** unibody with a **closed back** (camera window machined in) and an **open front**, closed by the cover glass with the display bonded to it. It assembles **from the front**: internals in, display and glass bonded last.
- **Hinge:** a separate module screwed into both unibodies through the hinge end, covered by the aluminium spine.

Why this split: the user-facing repair (battery) is two screws from the back, and the keyboard half needs no glue at all. The screen half uses adhesive only where sealing needs it (the glass).

---

## 3. Keyboard half

### 3.1 Inside face (deck)

| Feature | From the hinge | Notes |
|---|---|---|
| Lip | The unibody's outer wall, 0 to 2.8 mm in from every edge | Rises 0.65 mm above the keyboard deck with the body's 1.4 mm rounded edge on top, a flat top to about 2.5 mm in, then a 0.3 mm round down to the deck. Machined in the same unibody, no separate part. The screen half has a matching lip (see 4.1), so shut the halves meet at a 0.3 mm seam and look equally thick. Dips at the centre of the base end (thumb notch) |
| Thumb notch | Base end, centred, 14 mm wide | Smooth scoop in the keyboard lip, down to the deck; the screen half's lip stays whole there (the earpiece is in it): about a 1 mm opening when shut, so a thumb can lift the shut screen half; 0.25 mm or more clear of the USB-C opening below |
| Soft bumpers | 4, on the lip's flat top 1.7 mm in from the edge, 17.1 mm either side of the centre line, at both ends; 0.6 mm across | 0.3 mm tall, bridging the seam to the screen half's lip; together the lips and bumpers hold the glass 0.7 mm above the keys |
| Talk keys | 4.7 to 11.9 mm | 4 keys, 15.3 × 7.2 mm on a 16.0 mm pitch: plus (Call), dash (Message), hexagon (Contacts), star (Favourites) |
| Make keys | 13.0 to 20.2 mm | 4 keys, 15.3 × 7.2 mm on a 16.0 mm pitch: lens (Camera), wave (voice note), lines (Note), diamond (assignable) |
| Navigation row | 22.4 to 37.3 mm | Back and Menu: pill caps, 13.3 × 7.2 mm, 13.1 to 26.4 mm either side of the centre line, centred between the joystick ring and the keyboard edge, printed ◁ and □. Joystick: round, 13.8 mm, centre |
| Frets | Between the five typing rows | 4 bars, 63.1 × 0.5 mm, 0.3 mm tall, aluminium in the body colour |
| Joystick | Centred | Slide pad, 13.8 mm cap, in a recess ring 14.9 mm across; clicks |
| Number row | 39.5 to 46.7 mm | 1 to 0 |
| Key rows | 5 rows (numbers, Q–P, A–L, Z–M, bottom), 8.3 mm row pitch, keys 7.2 mm tall × 5.7 mm wide, 6.4 mm pitch across | Ends at 79.9 mm, 6.5 mm from the base edge. Everything within about 64 mm of the base (57 mm before the body grew 10% for the stock screen; the keyboard grew in proportion). Check thumb reach on the mock-up |
| Keyboard microphone | 74.1 mm, centred | 0.9 mm hole |

**Keycaps and legends:** double-shot PBT keycaps: the legend is a second moulded plastic running through the key, so it cannot wear off, and PBT does not polish shiny with use. At least 4.5:1 contrast against the key colour. The backlight shines through the legends; no hidden-until-lit icons are needed (in-app actions are labelled on screen).

**Key mechanism:** keys stand 0.86 mm above the deck. Typing keys are sculpted: each cap tilts about 3.4° towards the centre of the keyboard, raised at its outer edge, with its highest point still at 0.86 mm. With the shut screen 0.7 mm above the key tops, all travel must sit below that line. Target a low-profile scissor or butterfly-style mechanism with **0.5 to 0.6 mm travel** and a metal dome per key *(est.)*. Backlight: a light-guide film under the keys with side LEDs, used for the hidden-until-lit call icons and the legends.

**Keyboard controller:** a small microcontroller on the keyboard flex scans the matrix (44 keys, 8 talk and make keys, Back, Menu and the joystick's four directions and click) and drives the backlight. It talks to the main chip over one I²C or I³C bus, which keeps the wire count through the hinge low.

### 3.2 Back (battery door)

| Feature | Position | Notes |
|---|---|---|
| Door | 60.7 mm wide, 4.4 to 76.1 mm from the hinge; hooks under the frame at the hinge end | The whole back. Corners: 3.8 mm radius at the far end, 0.6 mm at the hinge end |
| Seam | 0.14 mm hairline round the door | Meets the two frame breaks, so it helps isolate the far-end frame antenna (section 9) |
| Screws | 2 × Torx T5, 27.5 mm either side of centre, 73.1 mm from the hinge (far end) | Flush heads, stainless steel; the hinge-end lip holds the other end |
| Battery | 64 mm wide, 9.7 to 72.1 mm from the hinge (64 × 62.4 mm), about 4.0 mm thick | About 2,850 mAh *(est.)*, single cell, 3.85 V nominal |
| Pull tab | Hinge end of the cell, centred, 10 mm wide | Lift-out; no adhesive |
| Sub-board | 34 mm wide, 65.4 to 70.7 mm | USB-C, charger, speaker amp; see 3.4 |

### 3.3 Edges

| Edge | Feature | From the hinge | Notes |
|---|---|---|---|
| Left | Silent switch | 10.5 to 15.5 mm | 2 positions; orange strip shows when on |
| Left | Connection switch | 34.3 to 44.3 mm | 3 positions (Open, Talk, Create); teal strip |
| Right | Power button with fingerprint sensor | 10.5 to 15.5 mm | Flush, mirrors the silent switch |
| Right | Zoom slider | 34.3 to 44.3 mm (centred at 39.3 mm) | Spring-return rocker in a 10 mm slot, mirroring the connection switch; ridged knob, 0.7 mm proud; about 2.5 mm deep |
| Base | USB-C | Centred | 9.0 × 3.2 mm opening |
| Base | Speaker grille (right) and mic grille (left) | 5 holes each, 6.8 to 12.0 mm from centre | Mirrored about USB-C |

**Zoom slider:** a sprung rocker with a centre rest and about 1.5 mm of travel each way, read by two switch contacts (or a Hall sensor for a soft, wear-free feel). A short press steps the zoom; holding keeps it going. The haptic actuator ticks for each step. Sealed with an O-ring round the slider shaft, as on the other switches. Only about 2.5 mm deep, so it stays clear of the battery.

**Connection switch, Create position:** a hardware cut. The switch contact must physically break the enable lines of the radio power rails (cellular, Wi-Fi, Bluetooth, GNSS, NFC), not just signal software. Design it to fail safe: a broken wire reads as "radios off".

**No override:** nothing may bypass the Create cut, in hardware or software, emergency calls included; there must be no path that re-enables a radio rail while the switch is in Create. The way out is the switch itself: sliding to Talk restores the cellular rail. The UI must say that Create blocks emergency calls, and if an emergency number is dialled in Create it must tell the user to slide to Talk. (A power-button latch that re-enabled the cellular rail was considered and rejected.)

### 3.4 Sub-board

Carries the parts that must sit by the USB-C port and the battery, so that only one high-current path crosses the hinge:

- USB-C receptacle (sealed type, 10 Gb/s), ESD protection, USB 3 redriver if testing needs one (section 7).
- **Charger and fuel gauge**, next to the battery: USB power → charger → battery all stays in this half.
- Base speaker amplifier (or the speaker wires go up to a smart amplifier on the main board; decide with the audio supplier).
- Contacts for the base speaker and the two keyboard-half microphones.

**Risk:** at 34 × 5.3 mm this board is tight for the charger, gauge and redriver. It may need to grow to about 34 × 10 mm, which shortens the battery by about 5 mm and costs about 180 mAh *(est.)*.

### 3.5 Stack-up through the keyboard half (7.5 mm) *(est.)*

From the inside face (keys) to the back:

| Layer | Thickness |
|---|---|
| Deck (unibody), with key openings | 0.6 mm |
| Key mechanism, domes, backlight film | 0.9 mm |
| Keyboard flex and controller | 0.4 mm |
| Graphite heat spreader (from the hinge strap) | 0.1 mm |
| Aerogel insulation sheet | 0.4 mm |
| Battery cell | 4.0 mm |
| Door gasket (compressed) and clearance | 0.3 mm |
| Battery door | 0.8 mm |
| **Total** | **7.5 mm** |

There is no slack. The battery thickness is the first thing to give if any layer grows.

---

## 4. Screen half

### 4.1 Inside face

| Feature | Position | Notes |
|---|---|---|
| Cover glass | Whole face inside the screen half's lip: 72 × 86.4 mm less 1.7 mm all round, recessed 0.65 mm below the lip (same profile as the keyboard lip, 1.7 mm wide). It reaches 1.6 mm beyond the pixels each side: the panel's own 0.9 mm edge plus a 0.7 mm seal | Aluminosilicate, about 0.55 mm *(est.)* |
| Display active area | 65.4 × 75.1 mm, 5.6 to 80.8 mm from the hinge, 3.3 mm side borders | Stock 3.92 in OLED (module outline about 67.3 × 79.9 mm, 0.7 to 0.8 mm thick, MIPI 4-lane; get the supplier's drawing for the border at each end) with an **on-cell touch layer** (Google certification needs touchscreen input; off in our interface, on only inside curated third-party apps); 1080 × 1240 pixels (419 ppi), 60 Hz (no scrolling to smooth). Target about 1,500 nits outdoors for the camera viewfinder in sunlight: check the stock panel against it |
| Front camera | 82.6 mm from the hinge, centred | About 12 MP; ring 2.7 mm across |
| Proximity and light sensors | Beside the front camera, 4.2 mm either side of centre | Under the glass, IR-transparent ink windows |

### 4.2 Back and edges

| Feature | Position | Notes |
|---|---|---|
| Rear camera | Centred at 74.4 mm from the hinge (12 mm from the far end), under the glass band | 8 mm ring, flush with the back; 48 to 50 MP, about 1/2", 26 mm, OIS. **Sapphire lens cover** recessed 0.1 mm, because a flush lens rubs the table whenever the phone lies on its back |
| Flash | 8.5 mm to one side of the camera | 3.6 mm window in a thin dark bezel: white LED plus a low-power full-colour (RGB) LED for the outside signals: missed call (green, breathing), a favourite calling (their colour, pulsing), charging (amber, then white when full) |
| Rear microphone | 8.5 mm to the other side | Mirrors the flash; a small hole through the glass band |
| Glass band | Back of the screen half, 44.9 to 84.0 mm from the hinge (39.1 mm), 67.2 mm wide | Flush black glass, the mirror of the battery door outline (same 2.4 mm inset, same corner radii). The radio window (section 9), and the cover for the camera, flash and cover screen. The flash needs a light barrier from the camera lens under the glass. The lid stays more than half metal |
| Cover screen | Under the glass band, centred, 47.1 to 66.9 mm from the hinge | Stock 1.91 in OLED strip: 536 × 240, 44.2 × 19.8 mm of pixels, module about 51.3 × 22.4 × 0.75 mm, MIPI 1-lane, no touch layer. Shows the caller, missed calls and the rear camera's viewfinder; upright with the hinge held up, so the picture turns over in software when the phone is open. One seller lists the part as end of life: confirm supply or choose an equivalent strip. It replaced a one-line 0.91 in screen |
| Card tray | Left edge, 36.7 to 49.7 mm (13 mm long) | Directly over the connection switch when shut. Double-sided: nano SIM one side, microSD the other. Gasket |
| Earpiece | Slit between the far edge of the glass and the lip, 10 × 0.4 mm, centred, facing the ear | Acoustic channel from an offset receiver, passing beside the front camera module. Moved from the far-end edge, where it fired away from the ear |
| Top microphone | Far-end edge, centred | |

### 4.3 Internal layout *(est.)*

| Zone | From the hinge | Contents |
|---|---|---|
| Hinge zone | 0 to about 9 mm | Hinge module mounting, flex entry, graphite strap entry |
| Main board | About 9 to 60 mm (8 mm longer since the body grew; the layout is to be redone with the internal architecture) | Stacked (sandwich) board: chip, memory, storage, modem and RF front end, power management, Wi-Fi/Bluetooth, NFC controller, audio, eSIM. L-shaped to leave room for the card reader |
| Card reader | Left edge, about 36 to 51 mm, 15 mm deep | Edge connector on the main board |
| Haptic actuator | About 60 to 68 mm, centred | Large X-axis linear resonant actuator, about 34 × 8 × 3.5 mm *(est.)* |
| Cameras and receiver | About 70 to 86 mm | Rear camera module, front camera, sensors, earpiece receiver (offset from centre, channelled to the slit) |

**Main board and the display:** the display flex folds back to the board at the far end of the panel, so nothing crosses the hinge for the display.

### 4.4 Stack-up through the screen half (7.5 mm) *(est.)*

Through the main board area:

| Layer | Thickness |
|---|---|
| Cover glass | 0.55 mm |
| OLED panel (on-cell touch) | 0.35 mm |
| Copper plate and graphite sheet behind the display | 0.15 mm |
| Midframe rib (unibody) | 0.6 mm |
| Main board, stacked, with shields | 2.6 mm |
| Graphite sheets to the back | 0.1 mm |
| Back wall (unibody) | 0.8 mm |
| Clearance for component height | 2.35 mm |
| **Total** | **7.5 mm** |

**Under the cover screen (open):** the stock main panel is about 0.75 mm, not the 0.35 mm above, and the cover screen with its glass and adhesive takes about 0.85 mm more than the plain back wall did. Together they cut the 2.35 mm component clearance to about 1.1 mm across 47 to 67 mm from the hinge, where the haptic actuator (3.5 mm) and the end of the main board sit. Settle it with the internal architecture: move the actuator, thin the board there, or make the screen half a little thicker.

**Camera clash, resolved:** the rear camera module (about 9.5 mm square, about 6 mm tall from the back) and the front camera module (about 5.5 mm square, about 3.5 mm tall from the glass) overlapped by about 1 mm at the far end. Krupal chose to move the rear camera 2 mm towards the hinge: its module now spans about 69.7 to 79.2 mm from the hinge, and the front module 79.9 to 85.4 mm, 0.7 mm clear. **Open:** the front module's outer edge is only 1.0 mm from the far end, inside the 1.7 mm wall, so it needs a smaller module or a pocket in the wall; settle it with the internal architecture.

---

## 5. Hinge

| | |
|---|---|
| Type | Hidden, multi-link hinge module, one per phone, screwed into both halves |
| Range | 0° to 180°, holds any angle by friction; firm detents at 0° (shut) and 180° (flat) |
| Gap when shut | 1.6 mm between the halves |
| Spine | Solid aluminium cover in the body colour, 70 mm long with rounded ends; D-shaped section (flattened elliptical outside, flat inside); turns at half the hinge angle through a gear train. Shut: 3.5 mm proud of the hinge end, flush into both backs, 1 mm seam beside the hinge ends. Open flat: tucked 0.1 mm below the inner faces |
| Cycle life | 200,000 open and close cycles *(target)* |
| Holding torque | Enough to hold the screen half at any angle with the phone in one hand; open with one thumb *(to set with mock-ups)* |
| Lid sensing | Hall sensor in the screen half and magnet in the keyboard half detect open/shut (answer and end calls). A second Hall sensor or an angle sensor reads the hinge angle |

**Through the hinge** (inside the hinge's central channel, with a service loop):

1. **Main flex**, multi-layer, carrying signals and power (section 7).
2. **Graphite heat strap**, flexible, from the main board area to the spreader under the keyboard (section 8).
3. **Micro-coax cables** for the antennas in the keyboard half (section 9).

Each half is sealed on its own: the flex, strap and coax pass through the wall of each unibody through a sealed slot (overmoulded grommet).

---

## 6. Fasteners

All counts and sizes are *(est.)* except the battery door. Internal screws use Torx heads too, so one kit services the whole phone.

| Where | What it holds | Qty | Type |
|---|---|---|---|
| Battery door | Door to keyboard unibody, far end (the hinge end hooks under a lip in the frame) | 2 | M1.4 × 2.5 mm Torx T5, stainless, flush; into **steel threaded inserts** pressed into the aluminium |
| Keyboard half | Keyboard module to deck | 6 | M1.2 Torx T3 |
| Keyboard half | Sub-board and USB-C bracket (takes plug forces) | 3 | M1.4 Torx T5 |
| Keyboard half | Zoom slider bracket | 2 | M1.2 Torx T3 |
| Keyboard half | Switch brackets (silent, connection) | 4 | M1.2 Torx T3 |
| Keyboard half | Power button and fingerprint bracket | 2 | M1.2 Torx T3 |
| Keyboard half | Speaker module | 2 | M1.2 Torx T3 |
| Both halves | Hinge module | 8 (4 per half) | M1.6 Torx T5, with thread-locker |
| Screen half | Main board | 5 | M1.4 Torx T5 |
| Screen half | Card reader bracket | 2 | M1.2 Torx T3 |
| Screen half | Rear camera bracket | 2 | M1.2 Torx T3 |
| Screen half | Front camera, sensors and receiver bracket | 2 | M1.2 Torx T3 |
| Screen half | Haptic actuator | 2 | M1.2 Torx T3 |
| **Total** | | **42** | |

**No glue** in the keyboard half. In the screen half, adhesive is used only for the cover glass (a sealing gasket adhesive, releasable with heat) and for thin graphite sheets.

**Door clamping, decided:** four corner screws might not press the gasket evenly along a 72 mm door. Krupal chose a **lip at the hinge end** that hooks under the frame, with **two screws** clamping the far end. The lip and the screws together load the gasket from both ends; a door prototype must still confirm even compression along the long sides (a light internal rib is the fallback).

---

## 7. Electrical architecture

### 7.1 Power tree

```
USB-C (keyboard half)
  └─ charger + fuel gauge (sub-board) ── battery (1 cell, 3.85 V nominal, ~2,850 mAh)
                                   │
                                   └─ VSYS (3.4 to 4.4 V) ──► through the hinge flex ──► screen half
                                                                        │
                                       power management chip(s) paired with the main chip
                                         ├─ chip cores, memory, storage
                                         ├─ display (OLED supplies)
                                         ├─ cameras
                                         ├─ radios (modem, RF, Wi-Fi/BT, GNSS, NFC) ◄── gated by the Create switch
                                         ├─ audio, haptics, sensors
                                         └─ back to the keyboard half: keyboard controller and backlight,
                                            fingerprint sensor, zoom slider, switches (low current, via the flex)
```

Only **one high-current path** crosses the hinge (VSYS and its returns). The flex needs several wide copper layers for it: plan for peaks of about 4 A *(est.)*.

### 7.2 Signals through the hinge flex *(est.)*

| Group | Lines |
|---|---|
| Power | VSYS (several), ground (several) |
| USB-C | USB 3 transmit and receive pairs, USB 2 pair, CC1, CC2, SBU |
| Charger and gauge | I²C (2) plus interrupt |
| Keyboard | I²C or I³C (2), interrupt, backlight supply |
| Fingerprint sensor | SPI (4), interrupt, reset |
| Zoom slider | 2 |
| Switches | Silent (1), connection (2), power key (1) |
| Create radio cut | 1 or 2 dedicated lines to the radio rail switches |
| Audio | 2 microphone PDM lines with clock; speaker as I²S (amp on the sub-board) or speaker wires (amp on the main board) |
| Lid sensing | Magnet only (the sensors are in the screen half) |

About 40 lines in all. One wide multi-layer flex, or two narrower ones side by side.

**Risk, USB 3 through a moving hinge:** the 10 Gb/s pairs run about 100 mm from the port to the chip through a flexing cable. Impedance-controlled flex, and possibly a redriver on the sub-board. Validate signal quality over the full hinge cycle life. Fallback: USB 2 (as many entry-level phones ship), at the cost of slower video transfer. **Decided:** design for USB 3 with a redriver on the sub-board; drop to USB 2 only if hinge-cycle testing fails.

### 7.3 Parts list (beyond the Core parts table in the README) *(candidates)*

| Function | Part type |
|---|---|
| Power management | The chip vendor's paired PMIC(s) |
| Charger | Single-cell switching charger with USB Power Delivery |
| Fuel gauge | Single-cell fuel gauge, on the sub-board |
| USB 3 signal | Redriver, only if testing needs it |
| Keyboard | Small microcontroller with matrix scan and LED driver |
| Haptics | Haptic driver for the linear actuator |
| Outside signal | RGB LED driver for the flash's colour LED |
| Audio | Smart speaker amplifiers (earpiece and base), codec in the chip or separate |
| Motion | 6-axis IMU (stabilisation, orientation) |
| Lid and angle | Hall sensors, magnet |
| Proximity and light | Combined sensor |
| eSIM | eUICC chip |
| NFC | NFC controller and antenna (section 9) |
| Fingerprint | Side-key capacitive sensor module |

---

## 8. Heat

Restated from the README with placement:

1. The chip touches a graphite stack (copper heat spreader if testing shows it is needed) under the main board shield, which is bonded to the **inside of the screen half's back wall**. The back is the main radiator when open.
2. The **copper plate and graphite sheet behind the display** spread hot spots on the screen side.
3. The **flexible graphite strap through the hinge** carries heat to a spreader under the keyboard deck, bonded to the keyboard half's frame. Open, both halves shed heat.
4. **Aerogel** between that spreader and the battery keeps the cell cool.
5. Target: 30 minutes of 4K60 recording without throttling, at a comfortable surface temperature. To be proven on a thermal prototype.

---

## 9. Antennas

The shell is aluminium, which blocks radio, so the antennas need openings. The first plan hid them all (hinge joints and the battery door seam, no visible lines); it was dropped in December 2026 as too risky to build on. Now there are two visible features, placed symmetrically: a glass band on the back of the screen half (section 4.1) and four breaks in the frame. **This is a starting layout for an antenna engineer, not a verified design.**

| Antenna | Where | Why |
|---|---|---|
| Main cellular (transmit) | Far-end frame segment of the keyboard half, between its two breaks | The far end of the phone from the head on a call, best for SAR |
| Cellular diversity | Far-end frame segment of the screen half, between its two breaks, backed by the glass band | Opposite end from the main when the phone is open |
| Wi-Fi and Bluetooth | Behind the glass band, in the margin beside the cover screen | A clear window, away from the hand on the base |
| GNSS (dual-band) | Behind the glass band, in the margin beside the cover screen | High on the phone when it is open in the hand |
| NFC | Coil behind the glass band, round the camera | A clear window instead of a slot in metal. Tap with the lid of the shut phone, or the back of the open screen half |

**Breaks:** 1 mm wide, 29 mm from the far end of each half, on both side edges, filled with plastic in the body colour. Each runs from the back, round the edge and over the lip. They sit clear of the side controls (zoom slider, switches, card tray). On the screen half they run into the side of the glass band. The cover screen is itself a sheet of metal layers that blocks radio, so only the glass margins round it (about 11 mm each side, and the strip by the camera) are window. On the keyboard half they meet the battery door seam, so the door must be electrically isolated from the frame there: the gasket insulates, the hinge-end lip needs an insulating liner, and the two screws need **insulating bushes** (or the inserts are isolated). Shut, both antenna ends sit together at the end away from the hinge. The modem is in the screen half; the feed to the keyboard-half antenna crosses the hinge as micro-coax. The hinge joints remain available for a further antenna if testing asks for one.

---

## 10. Sealing (IP68)

| Opening | Seal |
|---|---|
| Battery door | Perimeter gasket, compressed by the hinge-end lip and the two far-end screws (section 6) |
| Card tray | Silicone gasket on the tray |
| Silent and connection switches | O-ring on each slider shaft, sealed behind the visible slot |
| Power button | Sealed membrane behind the key |
| Zoom slider | O-ring on the slider shaft |
| USB-C | Sealed receptacle, sealed to the unibody |
| Speaker, microphones, earpiece | Water-resistant mesh membranes behind each opening |
| Cover glass | Sealing adhesive gasket round the glass |
| Hinge crossings | Overmoulded grommets where the flex, strap and coax enter each half |

Target: IP68 at the same depth and time as current flagship phones.

---

## 11. Assembly and repair

### 11.1 Assembly order

**Keyboard half (from the back):**
1. Press steel threaded inserts into the unibody.
2. Fit keycaps and mechanism from behind the deck; fit the keyboard module and flex.
3. Fit the edge controls: switches, power button and fingerprint, zoom slider.
4. Fit the speaker, microphones and sub-board with USB-C.
5. Lay the graphite spreader and aerogel.
6. Fit the battery, connect it, close the door.

**Screen half (from the front):**
1. Fit the camera modules, flash, rear mic, card reader, haptic actuator, receiver.
2. Fit the graphite sheets and main board; connect cameras and card reader.
3. Fit the front camera and sensors.
4. Bond the display and cover glass.

**Join:** route the hinge flex, strap and coax through the grommets, screw the hinge module into both halves, fit the spine.

### 11.2 Repair paths

| Job | Steps | Who |
|---|---|---|
| Battery | 2 × T5 screws, lift the far end, slide the door out of its lip, unplug, lift by the tab | **The owner** |
| SIM or microSD | Pin in the tray | The owner |
| Keyboard | Battery out, then the keyboard module from behind | Repair shop |
| Sub-board, USB-C, speaker | Battery out | Repair shop |
| Screen | Heat, lift the glass and display, reseal | Repair shop |
| Hinge | Battery out (keyboard-half screws), screen off (screen-half screws) | Repair shop |

---

## 12. Testing and certification

| Test | Target |
|---|---|
| Drop | 1.5 m onto hard floor, shut and open, all faces and corners; the door must stay on |
| Hinge cycle | 200,000 cycles; torque, flex and USB signal checked throughout |
| Water and dust | IP68 after hinge cycling and 50 battery-door removals |
| Battery door | 50 open/close cycles without thread wear or gasket loss |
| Keys | Key life and feel; dome life to the supplier's rating |
| Zoom slider, switches, power button | Cycle life to the supplier's rating |
| USB-C | 10,000 insertions |
| Heat | 30 minutes of 4K60 without throttling; surface temperature limits |
| Finish | Sweat and salt exposure on each anodised colour |
| Radio | Antenna efficiency shut and open, in hand and in a pocket; SAR at head and body |
| Regulatory | Radio and safety certification for each market; battery transport (UN 38.3) and cell safety standards |

---

## 13. Risks, in order

1. **Door gasket pressure** with the hinge lip and two screws (section 6). Prototype early.
2. **USB 3 through the hinge** (section 7.2). Fallback is USB 2.
3. **Camera spacing** at the far end of the screen half: resolved on paper (section 4.4) with 0.9 mm clearance; confirm in CAD.
4. **Antennas** in a metal body: the glass band and frame breaks are unverified, the cover screen takes most of the window, and both antenna ends sit together when the phone is shut in a pocket (section 9). The cover screen also leaves only about 1.1 mm of component clearance under it (section 4.4).
5. **Keyboard half stack-up** has no slack (section 3.5); the battery absorbs any growth.
6. **Sub-board space** for the charger and gauge (section 3.4); may cost battery length.
7. **Stock 3.92 in display**: confirm the drawing (border at each end, connector tail), brightness, how long it will stay in production, and a second source.
8. **Key travel** within 0.86 mm above the deck and a 0.7 mm screen clearance (section 3.1).
9. **Heat** in a phone with two thirds of a slab phone's surface (section 8).

---

## 14. Not yet decided

- The chip (waits on software), which sets the main board, power management and parts of the hinge flex.
- Width: 72 mm, set by the stock screen, still to be confirmed by hand with a keyboard mock-up before tooling.
- Speaker amplifier placement (sub-board or main board).

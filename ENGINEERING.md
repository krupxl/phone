# QWERTY Flip: Engineering Brief

The design input for the engineering team. `README.md` says what the phone is and why; this says how it could be built, half by half, down to the screws.

**How to read the numbers.** Outside dimensions and positions come straight from the 3D model (`model.html`) and are fixed design intent. Everything inside the shell (thicknesses, part sizes, screw counts, signal lists) is a first estimate for the team to verify against supplier datasheets, CAD and prototypes. Estimates are marked *(est.)*. Nothing here replaces CAD, PCB layout or tolerance analysis.

**The inside is checked by a script.** Every internal part is listed in the model as a box with a size and a place (`PARTS` in `model.html`); the tables in 3.6 and 4.3 are that list. `node tools/fit-check.js` fails if any part leaves its half or two parts share the same space, and prints the stack of parts through six points. It passes. The model's **See inside** button draws the same boxes.

**Open variable: the chip.** The main chip (with its power management chip and modem) is either a MediaTek Dimensity 8500 class or a current Qualcomm Snapdragon 8s class part. The choice waits on the software decision. This brief is written so either fits; where they differ, both are noted.

Positions are given as millimetres **from the hinge** along the length of each half, and **from the centre line** across the width (minus is left, looking at the inner faces of the open phone). Depth is measured from a half's inner face (the glass, or the keyboard deck) towards its back, 0 to 7.5 mm.

---

## 1. Overall

| | |
|---|---|
| Width | 73 mm |
| Each half | 87.6 × 73 × 7.5 mm, exactly 6:5 |
| Closed | 91 × 73 × 17 mm (two halves, 1.6 mm gap, spine 3.5 mm proud of the hinge end) |
| Open flat | 175 × 73 mm, 12:5 |
| Corners | 1.4 mm edge bevel all round; outer corners 6.2 mm radius at the far ends, 1.6 mm at the hinge end. Every corner radius (body, glass, display, door, keys, buttons, ports) is a **G2 continuous-curvature corner**, not a plain arc: a clothoid lead-in from each straight edge, curvature rising evenly from zero to 1/r, then the arc. 60% smoothing (27° of each 90° turn in the lead-ins), so a corner starts about 1.5 r from its vertex; the stated radius is the tightest point. Where a part is too small for full smoothing (pill-ended buttons and ports), smoothing reduces first |
| Material | Bead-blasted 6000-series aluminium, anodised (clear, or dyed for colours) |
| Weight | About 195 to 215 g *(est.)*, unconstrained by design |

**Split of contents (bottom-heavy by design):**

- **Keyboard half:** keyboard, battery, a small USB-C and charging sub-board, edge controls (silent switch, connection switch, power button, zoom slider), two microphones, base speaker, lid magnet, the main cellular antenna.
- **Screen half:** display, cover screen, main board (chip, memory, storage, modem, radios), card reader, rear and front cameras, flash, earpiece, haptic actuator, sensors, two microphones, the other antennas.

**Why the body is 73 × 87.6 mm.** Along its length a half has to hold, in order: the lip (1.7 mm), the glass seal (0.7 mm), the stock panel's connector tail (about 3.8 mm), the pixels (75.1 mm), the panel's far edge and the front camera (about 3.6 mm), the seal and the lip again. That is 87.4 mm; the 86.4 mm half was 1 mm short. Keeping 6:5 and equal borders at both ends gives 73 × 87.6 mm. The tail length is taken from the panel's outline less its pixels, with 0.9 mm assumed at the three plain edges; **the supplier's drawing must confirm it**.

---

## 2. Construction

Each half is a **machined aluminium unibody** (one block per half: walls, deck or back, and internal ribs and bosses in one part).

- **Keyboard half:** unibody with the keyboard deck on the inside face and an **open back**, closed by the battery door. It assembles **from the back**: keycaps and mechanism go in from behind the deck (as a laptop top case), then the internals, then the battery and door. Everything is reachable through the door.
- **Screen half:** unibody with a back that is closed except for one opening at the far end, filled by the **glass band** (with the cover screen, antennas and camera cover), and an **open front**, closed by the cover glass with the display bonded to it. It assembles **from the front**: internals in, then a separate midframe plate, display and glass bonded last.
- **Hinge:** a separate module screwed into both unibodies through the hinge end, covered by the aluminium spine.

Why this split: the user-facing repair (battery) is two screws from the back, and the keyboard half needs no glue at all. The screen half uses adhesive only where sealing needs it (the glass).

---

## 3. Keyboard half

### 3.1 Inside face (deck)

| Feature | From the hinge | Notes |
|---|---|---|
| Lip | The unibody's outer wall, 0 to 2.8 mm in from every edge | Rises 0.65 mm above the keyboard deck with the body's 1.4 mm rounded edge on top, a flat top to about 2.5 mm in, then a 0.3 mm round down to the deck. Machined in the same unibody, no separate part. The screen half has a matching lip (see 4.1), so shut the halves meet at a 0.3 mm seam and look equally thick. Dips at the centre of the base end (thumb notch) |
| Thumb notch | Base end, centred, 14 mm wide | Smooth scoop in the keyboard lip, down to the deck; the screen half's lip stays whole there (the earpiece is in it): about a 1 mm opening when shut, so a thumb can lift the shut screen half; 0.25 mm or more clear of the USB-C opening below |
| Soft bumpers | 4, on the lip's flat top 1.7 mm in from the edge, 19.1 mm either side of the centre line, at both ends; 0.6 mm across | 0.3 mm tall, bridging the seam to the screen half's lip; together the lips and bumpers hold the glass 0.7 mm above the keys |
| Talk keys | 5.9 to 13.1 mm | 4 keys, 15.6 × 7.2 mm on a 16.3 mm pitch: plus (Call), dash (Message), hexagon (Contacts), star (Favourites) |
| Make keys | 14.2 to 21.4 mm | 4 keys, 15.6 × 7.2 mm on a 16.3 mm pitch: lens (Camera), wave (voice note), lines (Note), diamond (assignable) |
| Navigation row | 23.6 to 38.5 mm | Back and Menu: pill caps, 13.3 × 7.2 mm, 13.3 to 26.6 mm either side of the centre line, centred between the joystick ring and the keyboard edge, printed ◁ and □. Joystick: round, 13.8 mm, centre |
| Frets | Between the five typing rows | 4 bars, 64.1 × 0.5 mm, 0.3 mm tall, aluminium in the body colour |
| Joystick | Centred | Slide pad, 13.8 mm cap, in a recess ring 14.9 mm across; clicks |
| Number row | 40.7 to 47.9 mm | 1 to 0 |
| Key rows | 5 rows (numbers, Q–P, A–L, Z–M, bottom), 8.3 mm row pitch, keys 7.2 mm tall × 5.8 mm wide, 6.5 mm pitch across | Ends at 81.1 mm, 6.5 mm from the base edge. Everything within about 64 mm of the base (57 mm before the body grew 10% for the stock screen; the keyboard grew in proportion). Check thumb reach on the mock-up |
| Keyboard microphone | 82.9 mm, centred | 0.9 mm hole |

**Keycaps and legends:** double-shot PBT keycaps: the legend is a second moulded plastic running through the key, so it cannot wear off, and PBT does not polish shiny with use. At least 4.5:1 contrast against the key colour. The backlight shines through the legends; no hidden-until-lit icons are needed (in-app actions are labelled on screen).

**Key mechanism:** keys stand 0.86 mm above the deck. Typing keys are sculpted: each cap tilts about 3.4° towards the centre of the keyboard, raised at its outer edge, with its highest point still at 0.86 mm. With the shut screen 0.7 mm above the key tops, all travel must sit below that line. Target a low-profile scissor or butterfly-style mechanism with **0.5 to 0.6 mm travel** and a metal dome per key *(est.)*. Backlight: a light-guide film under the keys with side LEDs, shining through the legends.

**Keyboard controller:** a small microcontroller on the keyboard flex scans the matrix (44 keys, 8 talk and make keys, Back, Menu and the joystick's four directions and click) and drives the backlight. It talks to the main chip over one I²C or I³C bus, which keeps the wire count through the hinge low.

### 3.2 Back (battery door)

| Feature | Position | Notes |
|---|---|---|
| Door | 68.2 mm wide, 4.4 to 85.2 mm from the hinge; hooks under the frame at the hinge end | The whole back. Corners: 3.8 mm radius at the far end, 0.6 mm at the hinge end |
| Seam | 0.14 mm hairline round the door | Meets the two frame breaks, so it helps isolate the far-end frame antenna (section 9) |
| Screws | 2 × Torx T5, 31.3 mm either side of centre, 82.2 mm from the hinge (far end) | Flush heads, stainless steel; the hinge-end lip holds the other end |
| Battery | 65 mm wide, 9.7 to 73.3 mm from the hinge (65 × 63.6 mm, the last 3.5 mm being its protection board and contacts), 4.0 mm thick | About 2,950 mAh *(est.)*, single cell, 3.85 V nominal |
| Pull tab | Hinge end of the cell, centred, 10 mm wide | Lift-out; no adhesive |
| Sub-board | 74.3 to 85.1 mm from the hinge, left of the USB-C port, with an arm behind the port | USB-C, charger, fuel gauge; see 3.4 |

### 3.3 Edges

| Edge | Feature | From the hinge | Notes |
|---|---|---|---|
| Left | Silent switch | 10.5 to 15.5 mm | 2 positions; orange strip shows when on |
| Left | Connection switch | 38.8 to 48.8 mm | 3 positions (Open, Talk, Create); teal strip |
| Right | Power button with fingerprint sensor | 10.5 to 15.5 mm | Flush, mirrors the silent switch |
| Right | Zoom slider | 38.8 to 48.8 mm (centred at 43.8 mm) | Spring-return rocker in a 10 mm slot, mirroring the connection switch; ridged knob, 0.7 mm proud; about 2.5 mm deep |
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
- Contacts for the battery, the base speaker and the two keyboard-half microphones.

**Size, settled on paper:** the board is L-shaped: 23 × 10.8 mm to the left of the USB-C port, plus an 11.5 × 3.7 mm arm behind the port, about 290 mm² in all. It was 34 × 5.3 mm (180 mm²), which was too tight for the charger, gauge and redriver. The new board uses the room beside the port, between the battery and the base wall, so the battery did not have to shrink. The base speaker takes the matching space on the right.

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

### 3.6 Internal layout *(est.)*

Size is length (along the phone) × width × height. Every row is a box in the model's parts list.

| Part | Size, mm | From the hinge | From the centre line | Depth | Notes |
|---|---|---|---|---|---|
| Hinge mounts | 2 × 6.8 × 18 × 4.4 | 1.7 to 8.5 | 12 to 30, both sides | 2.0 to 6.4 | Bosses for the hinge module's screws |
| Hinge flex, heat strap, coax | 9 × 22 × 2.8 | 0 to 9 | −11 to 11 | 2.4 to 5.2 | Enters through a sealed slot between the mounts |
| Key switches, backlight, keyboard flex | 78.3 × 67 × 1.3 | 3.0 to 81.3 | −33.5 to 33.5 | 0.6 to 1.9 | One module, screwed to the deck from behind |
| Graphite spreader and insulation | 64.4 × 65 × 0.5 | 9.2 to 73.6 | −32.5 to 32.5 | 1.9 to 2.4 | 0.1 mm graphite, 0.4 mm aerogel |
| Power and USB flex | 65.3 × 22 × 0.25 | 9.0 to 74.3 | −11 to 11 | 2.15 to 2.4 | Runs **under** the battery in a channel cut in the insulation, from the hinge to the sub-board, so the battery lifts out with nothing lying over it |
| Battery cell | 60.1 × 65 × 4.0 | 9.7 to 69.8 | −32.5 to 32.5 | 2.4 to 6.4 | |
| Battery protection board | 3.5 × 65 × 4.0 | 69.8 to 73.3 | −32.5 to 32.5 | 2.4 to 6.4 | Part of the pack; contact pads face the base |
| Battery contacts | 1 × 12 × 2 | 73.3 to 74.3 | −22 to −10 | 3.5 to 5.5 | Sprung pins on the sub-board: no cable to unplug |
| Sub-board | 10.8 × 23, plus an arm 3.7 × 11.5; 2.2 tall | 74.3 to 85.1 | −28.5 to 6 | 3.3 to 5.5 | See 3.4 |
| USB-C port | 9.1 × 9 × 3.2 | 78.5 to 87.6 | −4.5 to 4.5 | 2.15 to 5.35 | Sealed receptacle on its own bracket |
| Base speaker | 11 × 15 × 3 | 75.2 to 86.2 | 7 to 22 | 2.6 to 5.6 | Behind the right grille |
| Base microphone | 2.7 × 3.5 × 1 | 83.4 to 86.1 | −11.5 to −8 | 2.1 to 3.1 | Behind the left grille |
| Keyboard microphone | 2.5 × 3.5 × 1 | 81.7 to 84.2 | −1.75 to 1.75 | 0.6 to 1.6 | Under its hole in the deck, above the USB-C port |
| Silent switch, power button | 6 × 3.7 × 2.5 each | 10 to 16 | Left and right walls | 2.5 to 5.0 | 2.5 mm inside the wall, 0.3 mm clear of the battery |
| Connection switch, zoom slider | 12 × 3.7 × 2.5 each | 37.8 to 49.8 | Left and right walls | 2.5 to 5.0 | As above |
| Door screw posts | 2 × 3.6 × 3.6 × 4.7 | 80.4 to 84.0 | 29.5 to 33.1, both sides | 2.0 to 6.7 | Steel inserts for the two door screws |
| Lid magnet | 2.6 × 2.5 × 1 | 76.2 to 78.8 | 25 to 27.5 | 2.0 to 3.0 | Faces the lid sensor in the screen half when shut |
| Frame antenna contacts | 2 × 3 × 1.5 × 2 | 60.6 to 63.6 | Inside each side wall | 3.0 to 5.0 | Spring contacts to the far-end frame segment, just beyond the breaks |

**Cables in this half:** the hinge flex splits at 9 mm from the hinge into (a) the power and USB flex under the battery to the sub-board, (b) the keyboard flex, which also picks up the four edge controls and the two microphones through short tails, and (c) the heat strap, which bonds to the graphite spreader. The micro-coax for the main cellular antenna runs down the left side beside the battery, 5 to 6.4 mm deep (below the edge controls), to the frame contact.

**Battery removal stays tool-light:** door off, lift the pack by its tab. Nothing crosses over the pack, and the sprung contacts mean no connector to unplug.

---

## 4. Screen half

### 4.1 Inside face

| Feature | Position | Notes |
|---|---|---|
| Cover glass | Whole face inside the screen half's lip: 73 × 87.6 mm less 1.7 mm all round, recessed 0.65 mm below the lip (same profile as the keyboard lip, 1.7 mm wide). It reaches 2.1 mm beyond the pixels each side: the panel's own 0.9 mm edge, a 0.7 mm seal and 0.5 mm to spare | Aluminosilicate, about 0.55 mm *(est.)* |
| Display active area | 65.4 × 75.1 mm, 6.2 to 81.4 mm from the hinge, 3.8 mm side borders | Stock 3.92 in OLED (module outline about 67.3 × 79.9 mm, 0.7 to 0.8 mm thick, MIPI 4-lane), fitted with its **connector tail at the hinge end**, where the 6.2 mm border hides it; the picture is turned over in software if the panel's own top is at the tail end. Get the supplier's drawing for the border at each end with an **on-cell touch layer** (Google certification needs touchscreen input; off in our interface, on only inside curated third-party apps); 1080 × 1240 pixels (419 ppi), 60 Hz (no scrolling to smooth). Target about 1,500 nits outdoors for the camera viewfinder in sunlight: check the stock panel against it |
| Front camera | 83.7 mm from the hinge, centred | About 12 MP; ring 2.7 mm across. A small-tip module: the lens barrel is 2.4 mm across and sits in the glass beyond the panel's far edge; its 5.5 mm base tucks behind the panel and into a shallow pocket in the far wall (4.4) |
| Proximity and light sensors | Beside the front camera, 4.2 mm either side of centre | Under the glass, IR-transparent ink windows |

### 4.2 Back and edges

| Feature | Position | Notes |
|---|---|---|
| Rear camera | Centred at 75.6 mm from the hinge (12 mm from the far end), in an opening in the glass band | 8 mm ring, flush with the back; the module may be at most 5.5 mm tall (4.4); 48 to 50 MP, about 1/2", 26 mm, OIS. **Sapphire lens cover** recessed 0.1 mm, because a flush lens rubs the table whenever the phone lies on its back |
| Flash | 8.5 mm to one side of the camera | 3.6 mm window in a thin dark bezel: white LED plus a low-power full-colour (RGB) LED for the outside signals: missed call (green, breathing), a favourite calling (their colour, pulsing), charging (amber, then white when full) |
| Rear microphone | 8.5 mm to the other side | Mirrors the flash; a small hole through the glass band |
| Glass band | Back of the screen half, 46.1 to 85.2 mm from the hinge (39.1 mm), 68.2 mm wide | Flush black glass, the mirror of the battery door outline (same 2.4 mm inset, same corner radii). The radio window (section 9), and the cover for the camera, flash and cover screen. The flash needs a light barrier from the camera lens under the glass. The lid stays more than half metal |
| Cover screen | Under the glass band, centred, 48.3 to 68.1 mm from the hinge | Stock 1.91 in OLED strip: 536 × 240, 44.2 × 19.8 mm of pixels, module about 51.3 × 22.4 × 0.75 mm, MIPI 1-lane, no touch layer. Shows the caller, missed calls and the rear camera's viewfinder; upright with the hinge held up, so the picture turns over in software when the phone is open. One seller lists the part as end of life: confirm supply or choose an equivalent strip. It replaced a one-line 0.91 in screen |
| Card tray | Left edge, 37.3 to 50.3 mm (13 mm long) | Directly over the connection switch when shut. Double-sided: nano SIM one side, microSD the other. Gasket |
| Earpiece | Slit between the far edge of the glass and the lip, 10 × 0.4 mm, centred, facing the ear | Acoustic channel from an offset receiver, passing beside the front camera module. Moved from the far-end edge, where it fired away from the ear |
| Top microphone | Far-end edge, centred, 4.9 mm from the inner face | Below the mid-line of the edge, to clear the front camera's base |

### 4.3 Internal layout *(est.)*

Size is length (along the phone) × width × height. Every row is a box in the model's parts list.

| Part | Size, mm | From the hinge | From the centre line | Depth | Notes |
|---|---|---|---|---|---|
| Cover glass | 84.2 × 69.6 × 0.55 | 1.7 to 85.9 | −34.8 to 34.8 | 0 to 0.55 | |
| Main display | 79.9 × 67.3 × 0.75 | 2.4 to 82.3 | −33.6 to 33.6 | 0.65 to 1.4 | Bonded to the glass; connector tail at the hinge end |
| Copper and graphite sheet | 74.2 × 65 × 0.15 | 7.0 to 81.2 | −32.5 to 32.5 | 1.4 to 1.55 | Cut away round the rear camera |
| Main display flex | 10.1 × 16 × 0.4 | 2.4 to 12.5 | −8 to 8 | 1.55 to 1.95 | Folds from the tail back to the board, passing under the hinge flex |
| Midframe plate | 50.1 × 69 × 0.6 | 9.5 to 59.6 | −34.5 to 34.5 | 1.55 to 2.15 | A separate plate, screwed on after the main board; it carries the display. It stops short of the haptic motor and the cameras |
| Hinge mounts | 2 × 6.8 × 18 × 4.5 | 1.7 to 8.5 | 12 to 30, both sides | 2.2 to 6.7 | |
| Hinge flex, heat strap, coax | 9.3 × 22 × 2.2 | 0 to 9.3 | −11 to 11 | 3.0 to 5.2 | Plugs into the hinge edge of the main board |
| Main board | About 3,000 mm² in three areas, 2.8 tall (1.9 under the glass band) | 9.5 to 59.5 | −34.5 to 34.5 | 3.8 to 6.6 | One board with parts and shields on both faces, not a stacked pair: there is room. A wing on the left by the hinge (9.5 to 35.5) stops short of the card reader; under the glass band it is one-sided and stops short of the right-hand antenna |
| Main chip and memory | 14 × 14 × 1.4 | 14 to 28 | 2 to 16 | 5.2 to 6.6 | On the back face of the board, under the **metal** part of the back, so its heat goes straight into the aluminium |
| Graphite to the back | 35.1 × 52 × 0.1 | 10 to 45.1 | −18 to 34 | 6.6 to 6.7 | |
| Card reader | 15 × 17.5 × 1.9 | 36.3 to 51.3 | Left wall to −19 | 2.8 to 4.7 | Beside the board, plugged into its edge |
| Antenna carrier | 39.1 × 68.2 × 0.4 | 46.1 to 85.2 | −34.1 to 34.1 | 5.7 to 6.1 | Plastic sheet behind the glass band; holds the cover screen and antennas. Open at the rear camera |
| Cover screen | 22.4 × 51.3 × 0.75 | 47.0 to 69.4 | −23.7 to 27.6 | 6.1 to 6.85 | Pixels centred; its connector tail is on the right |
| Wi-Fi and Bluetooth antenna | 22 × 9.1 | 47.1 to 69.1 | −34.1 to −25 | 6.7 to 6.85 | Film on the inside of the glass, left of the cover screen |
| GNSS and second Wi-Fi antenna | 22 × 5.6 | 47.1 to 69.1 | 28.5 to 34.1 | 6.7 to 6.85 | Right of the cover screen; narrower because of the cover screen's tail |
| NFC coil | Loop 15.4 × 32, 1.5 wide | 69.6 to 85.0 | −16 to 16 | 6.6 to 6.85 | Round the rear camera, flash and rear microphone |
| Frame antenna contacts | 2 × 3 × 1.5 × 2 | 60.6 to 63.6 | Inside each side wall | 3.0 to 5.0 | To the far-end frame segment, just beyond the breaks |
| Haptic motor | 8 × 34 × 3.5 | 60.5 to 68.5 | −17 to 17 | 2.1 to 5.6 | Between the board and the camera, where there is no midframe |
| Rear camera | 10 × 10 × 5.5 | 70.6 to 80.6 | −5 to 5 | 1.5 to 7.0 | Runs the full depth, from just behind the display to its own cover in the glass band |
| Rear camera cover | 8 × 8 × 0.3 | 71.6 to 79.6 | −4 to 4 | 7.1 to 7.4 | Sapphire, 0.1 mm below the back |
| Flash and colour light | 3.6 × 3.6 × 0.7 | 73.8 to 77.4 | 6.7 to 10.3 | 6.15 to 6.85 | |
| Rear microphone | 2.6 × 3.5 × 0.7 | 74.3 to 76.9 | −10.2 to −6.7 | 6.15 to 6.85 | |
| Front camera | Tip 2.4 × 2.4 × 2.0; base 5.5 × 5.5 × 1.6 | 81.0 to 86.5 | −2.75 to 2.75 | 0.6 to 4.2 | Tip at 82.5 to 84.9 mm, beyond the panel's edge |
| Proximity and light sensors | 2 × 1.2 × 1.2 × 1 | 83.1 to 84.3 | 3.6 to 4.8, both sides | 0.6 to 1.6 | |
| Earpiece | 6 × 12 × 2.2 | 80.0 to 86.0 | −19 to −7 | 1.7 to 3.9 | Left of the front camera, behind the display's far edge |
| Earpiece sound channel | 0.7 × 12 × 1.15 | 85.2 to 85.9 | −7 to 5 | 0.55 to 1.7 | Along the far wall, between the front camera and the wall, to the slit |
| Top microphone | 2.8 × 3.5 × 1 | 83.6 to 86.4 | −1.75 to 1.75 | 4.4 to 5.4 | Behind the front camera's base |
| Lid sensor | 2 × 2 × 0.8 | 76.5 to 78.5 | 25 to 27 | 1.6 to 2.4 | Hall sensor; faces the magnet in the keyboard half when shut |

**Cables in this half:** the main display flex (hinge end), the cover screen flex (its right-hand tail, to the board under the glass band), the rear and front camera flexes, a small far-end flex for the earpiece, top microphone, sensors and lid sensor, the antenna film's spring contacts, and the hinge flex. Nothing but the hinge flex, strap and coax leaves the half.

**What changed from the first plan:** the display's connector is at the hinge end, not the far end; the main board is one double-sided board rather than a stacked pair; the midframe is a separate plate; the haptic motor moved out from under the board's end to a clear bay under the cover screen.

### 4.4 Stack-ups through the screen half (7.5 mm) *(est.)*

Each column adds up to 7.5 mm, from the glass to the back. `node tools/fit-check.js` prints the same stacks from the parts list.

| Through the main chip | mm | Through the haptic motor | mm | Through the rear camera | mm |
|---|---|---|---|---|---|
| Cover glass | 0.55 | Cover glass | 0.55 | Cover glass | 0.55 |
| Adhesive | 0.1 | Adhesive | 0.1 | Adhesive | 0.1 |
| OLED panel (on-cell touch) | 0.75 | OLED panel | 0.75 | OLED panel | 0.75 |
| Copper and graphite sheet | 0.15 | Copper and graphite sheet | 0.15 | Gap (sheet cut away) | 0.1 |
| Midframe plate | 0.6 | Mounting gap | 0.55 | Camera module | 5.5 |
| **Spare** | **1.65** | Haptic motor | 3.5 | Gap | 0.1 |
| Main board with shields | 2.8 | Gap | 0.1 | Sapphire cover | 0.3 |
| Graphite to the back | 0.1 | Antenna carrier | 0.4 | Recess below the back | 0.1 |
| Back wall (unibody) | 0.8 | Cover screen | 0.75 | | |
| | | Adhesive | 0.1 | | |
| | | Glass band | 0.55 | | |
| **Total** | **7.5** | **Total** | **7.5** | **Total** | **7.5** |

**What the stacks say:**

- **The rear camera sets the thickness.** A module of 5.5 mm uses every bit of the 7.5 mm. Camera modules of this class (about 1/2", optical stabilisation) run from about 5.3 to 6.5 mm, so this is a choice of module, not a given. If the chosen one is taller, the options are a raised ring round the camera (up to about 1 mm) or a thicker screen half.
- **The main board has 1.65 mm to spare.** Room for taller parts, board-to-board connectors, or a stiffer midframe.
- **Under the cover screen, resolved.** The stock panel is 0.75 mm, not the 0.35 mm first assumed, and the cover screen with its carrier takes 1.25 mm behind the glass band. The haptic motor (3.5 mm) now sits in its own bay with no board or midframe above or below it, and fits with 0.65 mm of gaps. Under the rest of the glass band the board is one-sided (1.9 mm tall).

**Far end, resolved.** In the last 7 mm the half holds the rear camera (ends 7.0 mm from the far end), the front camera, the earpiece and its channel, the top microphone and the sensors:

- The front camera's 2.4 mm tip sits in the glass at 82.5 to 84.9 mm from the hinge: 0.3 mm beyond the panel's edge, 1.0 mm inside the glass edge.
- Its 5.5 mm base sits deeper (2.6 to 4.2 mm), behind the panel's edge and 0.1 mm into the far wall, which stays 1.1 mm thick there. It is 0.4 mm clear of the rear camera.
- The earpiece channel passes between the front camera's tip and the far wall, 0.26 mm clear.
- The top microphone sits behind the front camera's base, 0.2 mm clear, with its port 4.9 mm down the far-end edge.

These clearances are a few tenths of a millimetre: workable, but the first thing to check in CAD with real modules. An ordinary 3 mm-tip front camera does not fit without a longer body.

---

## 5. Hinge

| | |
|---|---|
| Type | Hidden, multi-link hinge module, one per phone, screwed into both halves |
| Range | 0° to 180°, holds any angle by friction; firm detents at 0° (shut) and 180° (flat) |
| Gap when shut | 1.6 mm between the halves |
| Spine | Solid aluminium cover in the body colour, 71 mm long with rounded ends; D-shaped section (flattened elliptical outside, flat inside); turns at half the hinge angle through a gear train. Shut: 3.5 mm proud of the hinge end, flush into both backs, 1 mm seam beside the hinge ends. Open flat: tucked 0.1 mm below the inner faces |
| Cycle life | 200,000 open and close cycles *(target)* |
| Holding torque | Enough to hold the screen half at any angle with the phone in one hand; open with one thumb *(to set with mock-ups)* |
| Lid sensing | Hall sensor in the screen half and magnet in the keyboard half, both 26 mm right of centre and about 10 mm from the far end, detect open/shut (answer and end calls). Shut, they are about 5 mm apart. A second Hall sensor or an angle sensor reads the hinge angle |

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
| Screen half | Midframe plate | 6 | M1.2 Torx T3 |
| Screen half | Card reader bracket | 2 | M1.2 Torx T3 |
| Screen half | Rear camera bracket | 2 | M1.2 Torx T3 |
| Screen half | Front camera, sensors and receiver bracket | 2 | M1.2 Torx T3 |
| Screen half | Haptic actuator | 2 | M1.2 Torx T3 |
| **Total** | | **48** | |

**No glue** in the keyboard half. In the screen half, adhesive is used only for the cover glass (a sealing gasket adhesive, releasable with heat) and for thin graphite sheets.

**Door clamping, decided:** four corner screws might not press the gasket evenly along an 81 mm door. Krupal chose a **lip at the hinge end** that hooks under the frame, with **two screws** clamping the far end. The lip and the screws together load the gasket from both ends; a door prototype must still confirm even compression along the long sides (a light internal rib is the fallback).

---

## 7. Electrical architecture

### 7.1 Power tree

```
USB-C (keyboard half)
  └─ charger + fuel gauge (sub-board) ── battery (1 cell, 3.85 V nominal, ~2,950 mAh)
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
| Compass | 3-axis magnetometer, on the main board near the hinge, away from the magnets in the haptic motor, speaker, earpiece and lid |
| Cover screen | Driven from the chip's second display output (1 lane). If the chosen chip has only one output, use a strip with an SPI interface instead |
| Proximity and light | Combined sensor |
| eSIM | eUICC chip |
| NFC | NFC controller and antenna (section 9) |
| Fingerprint | Side-key capacitive sensor module |

---

## 8. Heat

Restated from the README with placement:

1. The chip touches a graphite stack (copper heat spreader if testing shows it is needed) under the main board shield, which is bonded to the **inside of the screen half's back wall**. The back is the main radiator when open. The chip sits 14 to 28 mm from the hinge, under the metal part of the back, well clear of the glass band (which starts at 46 mm and conducts heat poorly).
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

**Breaks:** 1 mm wide, 29 mm from the far end of each half, on both side edges, filled with plastic in the body colour. Each runs from the back, round the edge and over the lip. They sit clear of the side controls (zoom slider, switches, card tray). On the screen half they run into the side of the glass band. The cover screen is itself a sheet of metal layers that blocks radio, so only the glass margins round it (about 10 mm on the left, 6 mm on the right where the cover screen's connector tail is, and the area round the camera) are window. The antennas there have about 4.5 mm of clear depth above the midframe; the main board stops short of them. On the keyboard half they meet the battery door seam, so the door must be electrically isolated from the frame there: the gasket insulates, the hinge-end lip needs an insulating liner, and the two screws need **insulating bushes** (or the inserts are isolated). Shut, both antenna ends sit together at the end away from the hinge. Each frame antenna is fed by spring contacts inside the side walls, 3 mm beyond the breaks (3.6 and 4.3). The modem is in the screen half; the feed to the keyboard-half antenna crosses the hinge as micro-coax and runs down the left side of the battery. The hinge joints remain available for a further antenna if testing asks for one.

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
4. Lay the graphite spreader, the power and USB flex, and the aerogel round it.
5. Fit the speaker, microphones and sub-board with USB-C; plug in the flex.
6. Drop in the battery (it presses onto the sprung contacts), close the door.

**Screen half (from the front, after the back window):**
1. Build the back window: bond the antenna film, the cover screen and the plastic carrier to the inside of the glass band, then bond the band into its opening in the back, from outside.
2. Fit the rear camera, flash, rear mic, haptic motor, earpiece and card reader.
3. Fit the graphite sheet and the main board; connect the cameras, cover screen, card reader and antenna contacts.
4. Screw on the midframe plate; fit the front camera, sensors and top microphone.
5. Plug in the display flex at the hinge end; bond the display and cover glass.

**Join:** route the hinge flex, strap and coax through the grommets, screw the hinge module into both halves, fit the spine.

### 11.2 Repair paths

| Job | Steps | Who |
|---|---|---|
| Battery | 2 × T5 screws, lift the far end, slide the door out of its lip, lift the pack by the tab (sprung contacts, nothing to unplug) | **The owner** |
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
3. **Rear camera height and the far end** of the screen half: the camera module must be 5.5 mm or less, and the front camera a 2.4 mm-tip type, with clearances of 0.2 to 0.4 mm between the parts there (section 4.4). Confirm in CAD with real modules.
4. **Antennas** in a metal body: the glass band and frame breaks are unverified, the cover screen takes most of the window, and both antenna ends sit together when the phone is shut in a pocket (section 9).
5. **Keyboard half stack-up** has no slack (section 3.5); the battery absorbs any growth.
6. **Power and USB under the battery**: a 0.25 mm flex in the insulation layer carries the charge current and the USB 3 pairs 65 mm under the cell (section 3.6). Check its heating, and the cell's, at full charge current.
7. **Stock 3.92 in display**: the body length rests on an assumed 3.8 mm connector tail at one end and 0.9 mm at the other three edges. Confirm the drawing first; also brightness, how long it will stay in production, and a second source.
8. **Key travel** within 0.86 mm above the deck and a 0.7 mm screen clearance (section 3.1).
9. **Heat** in a phone with two thirds of a slab phone's surface (section 8).

---

## 14. Not yet decided

- The chip (waits on software), which sets the main board, power management and parts of the hinge flex.
- Width: 73 mm, set by the stock screen and its connector tail, still to be confirmed by hand with a keyboard mock-up before tooling.
- Speaker amplifier placement (sub-board or main board).

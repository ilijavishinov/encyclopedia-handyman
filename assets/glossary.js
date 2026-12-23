/* Glossary of technical terms. lib.js loads this file and underlines the first occurrence of each
 * term in every paragraph of a lesson; hovering (or tapping) shows the definition and a link to the page
 * that covers the concept (if any). Add terms with tools/add_glossary.py, change them with tools/edit_glossary.py.
 * G("name|alias|alias", "plain-language definition", "page-slug")
 * Plurals ("…s", "…es", "…ies") are matched automatically. ALL-CAPS acronyms and one-word names with
 * capitals inside (pH, LiDAR) match only in exactly that spelling. */
(function () {
  const out = [];
  const G = (names, def, slug) => out.push({ names: names.split("|"), def, slug: slug || "" });

  G("consumer unit|fuse box|fuse board|breaker panel|electrical panel", "The box where the supply from the meter enters the home's wiring: a main switch plus the circuit breakers (or fuses) and RCDs for each circuit. Called a breaker panel in North America.", "consumer-unit-panel");
  G("circuit breaker|MCB", "A resettable automatic switch that disconnects a circuit when too much current flows (overload or short circuit). Switched off by hand, it is also the usual way to isolate one circuit.", "fuses-breakers");
  G("main switch|main breaker", "The switch in the consumer unit or panel that disconnects every circuit after it at once. The cables from the meter to it stay live.", "isolating-power");
  G("residual-current device|RCD", "A safety switch that compares the current going out on the line with the current coming back on the neutral and disconnects within a fraction of a second if some leaks away, for example through a person. Usually 30 mA in the UK and Europe.", "rcd-gfci");
  G("GFCI|ground-fault circuit interrupter|GFI", "The North American residual-current safety device, built into sockets or breakers; it trips at about 5 mA of leakage.", "rcd-gfci");
  G("borrowed neutral", "A neutral conductor that carries the return current of a circuit other than its own. It becomes live when disconnected even though its own breaker is off; BS 7671 does not permit it.", "isolating-power");
  G("multiwire branch circuit|shared neutral", "In North America, two 120 V circuits that share one neutral. Their breakers must be switched off together (tied handles or a two-pole breaker).", "isolating-power");
  G("safe isolation", "Disconnecting a circuit from every source of supply, securing the disconnection so it cannot be switched back on, and proving it dead at the point of work.", "isolating-power");
  G("lockout device|lockout", "A small clamp or cover that holds a breaker in the OFF position so it can be padlocked, so nobody can switch it back on while you work.", "isolating-power");
  G("two-pole voltage indicator|two-pole voltage detector|two-pole tester|voltage indicator", "A tester with two insulated probes that shows whether a voltage is present between the two points it touches. The recommended tool for proving dead.", "proving-dead");
  G("proving unit", "A small battery-powered box that produces a test voltage, used to check that a voltage tester works just before and just after a test.", "proving-dead");
  G("non-contact voltage detector|non-contact pen|volt stick|voltage stick", "A pen-shaped tester that beeps near a live conductor by sensing its electric field. Useful for finding live wires; not acceptable for proving anything dead.", "proving-dead");
  G("prove–test–prove|prove-test-prove", "The routine for proving dead: prove the tester on a known live source, test every pair of conductors, then prove the tester again.", "proving-dead");
  G("GS38", "HSE guidance note on electrical test equipment for low-voltage systems: insulated probes with finger guards and short tips, fused leads for multimeters, and proving testers before and after use.", "proving-dead");
  G("measurement category|CAT rating", "The rating (CAT II, III or IV) that says which part of an electrical installation a tester can safely be connected to; higher categories withstand bigger voltage surges.", "multimeter");
  G("neutral conductor", "The conductor that carries current back from the load to the supply. It is normally close to earth potential, but can be live in a fault, such as a borrowed neutral.", "live-neutral-earth");
  G("stile", "One of the two long side rails of a ladder, between which the rungs are fixed.", "ladder-safety");
  G("three points of contact", "Two feet and one hand (or two hands and one foot) on the ladder at all times while climbing.", "ladder-safety");
  G("1-in-4 rule", "Ladder angle guidance: one unit out from the wall for every four units up, about 75 degrees.", "ladder-safety");
  G("stability device|stand-off", "An accessory that stops a ladder slipping (stability device) or holds its top away from a gutter or window (stand-off).", "ladder-safety");
  G("coefficient of friction|friction coefficient", "The ratio of the largest sideways force a surface can resist before slipping to the force pressing the surfaces together.", "ladder-safety");
  G("centre of mass|center of mass", "The single point where the whole weight of a body can be taken to act.", "ladder-safety");
  G("tower scaffold", "A free-standing frame on wheels with a working platform and guard rails, safer than a ladder for longer jobs at height.", "ladder-safety");
  G("EN 131", "The European standard for portable ladders and stepladders.", "ladder-safety");
  G("asbestos insulating board|AIB", "A board made with asbestos for fire protection and insulation, used for ceiling tiles, partitions, panels and soffits. Crumbly enough that most work on it needs a licensed contractor in the UK.", "asbestos-awareness");
  G("lagging|pipe lagging", "Insulation wrapped around hot pipes, tanks and boilers; older lagging can contain a high proportion of loose asbestos.", "asbestos-awareness");
  G("vermiculite", "A shiny, pebble-like mineral used as loose-fill loft insulation; much of it in the US was contaminated with asbestos.", "asbestos-awareness");
  G("mesothelioma", "A cancer of the lining of the lungs, chest or abdomen, caused mainly by breathing in asbestos fibres decades earlier.", "asbestos-awareness");
  G("asbestosis", "Scarring of the lungs caused by breathing in asbestos fibres; a slowly progressing disease that cannot be cured.", "asbestos-awareness");
  G("control limit", "The UK legal maximum concentration of asbestos fibres in air for workers: 0.1 fibres per cubic centimetre averaged over 4 hours. A legal limit, not a safe level.", "asbestos-awareness");
  G("four-stage clearance", "The check at the end of licensed asbestos removal in Great Britain: an independent accredited analyst inspects the area and tests the air before issuing a certificate for reoccupation.", "asbestos-awareness");
  G("UKAS", "The United Kingdom Accreditation Service, which accredits laboratories, asbestos surveyors and analysts.", "asbestos-awareness");
  G("lower explosive limit|LEL|lower flammability limit", "The lowest concentration of a gas in air that can burn or explode: about 5 % for methane, 2.1 % for propane.", "gas-leak");
  G("upper explosive limit|UEL", "The highest concentration of a gas in air that can still burn: about 15 % for methane, 9.5 % for propane. Above it there is too little oxygen.", "gas-leak");
  G("odorant|mercaptan", "A strong-smelling sulphur compound added to natural gas and LPG so that leaks can be smelt long before they can burn.", "gas-leak");
  G("air change rate|air changes per hour", "How many times per hour a room's air is replaced by outside air.", "gas-leak");
  G("LPG|liquefied petroleum gas", "Propane or butane stored as a liquid under pressure in bottles or tanks; heavier than air, so leaks pool low.", "gas-leak");
  G("natural gas", "The piped fuel gas, mostly methane; lighter than air.", "gas-leak");
  G("meter control handle|emergency control valve", "The lever on the gas pipe at the meter that shuts off the supply to the home; in the UK it is off when the lever is at right angles to the pipe.", "gas-leak");
  G("Gas Safe Register|Gas Safe", "The official register of gas engineers in the UK (including Northern Ireland), the Isle of Man and Guernsey; anyone doing gas work as a business must be on it.", "gas-leak");
  G("carbon monoxide", "A colourless, odourless poisonous gas made when fuel burns badly. Detected only by a CO alarm.", "carbon-monoxide");
  G("BS 7671|IET Wiring Regulations", "The UK standard for electrical installations in buildings.", "permits-codes");
  G("National Electrical Code|NEC", "The US model code for electrical installations, adopted with local changes by states and cities.", "permits-codes");
  G("Part P", "The part of the Building Regulations in England (Wales has its own version) on electrical safety in dwellings; it makes some electrical work notifiable to building control.", "permits-codes");

  G("carboxyhaemoglobin|COHb|carboxyhemoglobin", "Haemoglobin with carbon monoxide stuck to it instead of oxygen. Given as a percentage of all the haemoglobin in the blood; it cannot carry oxygen, and it clears only slowly in fresh air.", "carbon-monoxide");
  G("flue|chimney flue", "The duct or chimney that carries the products of combustion from a fuel-burning appliance to the outside. Blocked, leaking or badly terminated flues are a main cause of carbon monoxide in homes.", "carbon-monoxide");
  G("spillage", "Combustion products coming back into the room instead of going up the flue, for example when the flue is blocked or an extractor fan pulls the gases back down.", "carbon-monoxide");
  G("room-sealed appliance|room-sealed|balanced flue", "An appliance that takes its combustion air from outside and sends its products straight outside through a sealed duct, so the room air never touches the flame. Safer than an open-flue appliance, which draws air from the room.", "carbon-monoxide");
  G("EN 50291", "The European standard for domestic carbon monoxide alarms: it sets how quickly an alarm must sound at 50, 100 and 300 ppm, and that it must stay silent at 30 ppm for at least two hours.", "carbon-monoxide");
  G("UL 2034", "The North American standard for domestic carbon monoxide alarms: it sets alarm windows at 70, 150 and 400 ppm and requires silence below 30 ppm.", "carbon-monoxide");

  G("multimeter|DMM|digital multimeter", "A hand-held instrument that measures voltage, resistance and current with one pair of leads and a rotary switch. It is a diagnostic tool, not a device for proving a circuit dead.", "multimeter");
  G("clamp meter", "A meter that measures the current in a conductor from the magnetic field around it, by clamping jaws around the cable, without becoming part of the circuit.", "multimeter");
  G("HRC fuse|high breaking capacity fuse", "A sand-filled fuse able to interrupt a very large fault current safely. The fuse inside a meter's current input must be of this type and the specified rating, or the meter loses its protection.", "multimeter");
  G("ghost voltage|phantom voltage", "A voltage a high-impedance meter shows on a disconnected conductor, picked up by capacitance from a live cable running alongside. It is real but carries almost no current, and it disappears on a two-pole tester.", "multimeter");
  G("root mean square|RMS|true-RMS", "The steady (DC) value that would produce the same heating as an alternating waveform. Mains \"230 V\" is an RMS value; the peaks reach about 325 V.", "multimeter");

  G("voltage drop", "The voltage lost along a cable or through a joint because of its own resistance, so that less than the supply voltage arrives at the appliance. It grows with the current and with the length and thinness of the cable.", "ohms-law");
  G("short circuit", "A fault where live and neutral (or live and earth) touch directly, with almost no resistance in between, so a very large current flows until the fuse or breaker opens the circuit.", "ohms-law");
  G("open circuit", "A break in the path, so no current can flow at all. A meter on the resistance range shows \"OL\" across an open circuit.", "ohms-law");
  G("watt", "The unit of power: one joule of energy per second. An appliance's rating in watts, divided by the supply voltage, gives the current it draws.", "ohms-law");
  G("ampere|amp", "The unit of electric current: how much charge passes a point each second.", "ohms-law");

  G("line conductor|live conductor|hot conductor", "The conductor held at mains voltage above earth: brown in the UK and Europe, black (or red or blue) in North America. Switches, fuses and single-pole breakers belong in this one.", "live-neutral-earth");
  G("protective conductor|earth conductor|equipment grounding conductor|CPC", "The wire that bonds exposed metalwork to the supply's earth. It carries no current in normal use; its job is to turn a fault to metal into a large current that trips the protection.", "live-neutral-earth");
  G("reversed polarity", "A wiring fault where line and neutral have been swapped. Everything still works, but switches and fuses now sit in the neutral, so appliances stay live when switched off.", "live-neutral-earth");
  G("earth fault loop impedance|Zs", "The total resistance of the path a line-to-earth fault current takes: out along the line, through the fault and back through the protective conductor and the supply. It must be low enough for the breaker or fuse to operate quickly.", "live-neutral-earth");
  G("switch wire|switch line", "In a lighting circuit, the conductor that runs from the switch back up to the lamp. It is a line conductor and should be sleeved brown, even though the cable core is often blue or black.", "live-neutral-earth");
  G("double insulated|class II", "An appliance or fitting built with two layers of insulation instead of an earth connection, marked with a square-inside-a-square symbol. It needs no protective conductor.", "live-neutral-earth");

  G("notifiable work", "Building work you must tell building control about before you start, or have certified by an installer registered with a competent person scheme. In England that includes new electrical circuits and a replacement consumer unit.", "when-to-call-a-pro");
  G("competent person scheme", "A registration scheme whose members may certify their own work as meeting the building regulations instead of notifying building control for each job.", "when-to-call-a-pro");
  G("permit", "Permission from the local building or permit office to start controlled work, usually followed by an inspection before the work is covered up. The rules are set town by town in the USA and Canada.", "when-to-call-a-pro");
  G("special location", "In the UK wiring rules, a place where the shock risk is higher and extra rules apply: the zones around a bath or shower, and rooms containing a swimming pool or sauna. Electrical work there is notifiable.", "when-to-call-a-pro");

  G("bimetal strip|bimetallic strip", "Two metals bonded together that expand by different amounts when heated, so the strip bends as it warms. In a circuit breaker it bends with the current's heat and trips it on a sustained overload.", "fuses-breakers");
  G("time–current curve|time-current curve|trip curve|tripping curve", "A chart of how long a fuse or breaker takes to open at each current: slow for small overloads, almost instant for short circuits.", "fuses-breakers");
  G("thermal trip", "The slow part of a circuit breaker: a bimetal strip heated by the current that trips it after seconds to minutes on an overload.", "fuses-breakers");
  G("magnetic trip|instantaneous trip", "The fast part of a circuit breaker: a coil whose pull snaps the breaker open within milliseconds when the current is many times its rating, as in a short circuit.", "fuses-breakers");
  G("rewirable fuse|semi-enclosed fuse|fuse wire", "An old type of fuse (BS 3036 in the UK) where a piece of fuse wire across a carrier melts on overcurrent. Slow, imprecise and easy to replace with the wrong wire.", "fuses-breakers");
  G("inrush current", "The brief surge, several times the running current, that motors, transformers and some power supplies draw at the moment they are switched on.", "fuses-breakers");
  G("RCBO", "A residual current device and a circuit breaker in one unit: it trips on earth leakage and on overload or short circuit, for a single circuit.", "rcd-gfci");
  G("rated residual operating current|IΔn", "The leakage current an RCD is designed to trip at, such as 30 mA. It must trip at that value and must not trip at half of it.", "rcd-gfci");
  G("earth leakage|leakage current", "Current that returns to the supply through earth instead of the neutral: from a fault, from moisture, or in small amounts from appliance filters. Residual current devices trip on it.", "rcd-gfci");
  G("ventricular fibrillation", "A chaotic quivering of the heart's main chambers that stops it pumping. Electric current through the chest can cause it; it is the usual cause of death from mains shocks.", "rcd-gfci");
  G("let-go current|let-go", "The largest current at which a person can still release a gripped live object; above it the muscles clamp on. Roughly 6 to 30 mA at 50 or 60 Hz.", "rcd-gfci");
  G("nuisance tripping|nuisance trip", "A protective device operating when nothing is dangerously wrong, for example an RCD tripped by the normal leakage of many appliances added together.", "tripping-breaker");
  G("ring final circuit|ring main|ring circuit", "The usual UK socket circuit: a cable that leaves the consumer unit, visits each socket and returns to the same breaker, so each socket is fed from both directions.", "replace-socket");
  G("radial circuit", "A circuit that runs from the board out to its outlets and ends at the last one, without returning; the usual socket circuit outside the UK.", "replace-socket");
  G("push-in terminal|back-stab|backstab", "A screwless hole on the back of some US receptacles where a conductor is held by a spring clip. Limited to 14 AWG solid copper on 15 A circuits, and more prone to poor contact than a screw.", "replace-socket");
  G("pigtail", "A short piece of conductor joining a device to the circuit conductors in a wire connector, so the current for the rest of the circuit does not pass through the device's terminals.", "replace-socket");
  G("contact resistance", "The extra resistance where two conductors touch, such as a wire under a terminal screw. Tiny when the joint is tight; a loose joint can have fifty times more, and heats as the current squared times that resistance.", "replace-socket");
  G("torque screwdriver", "A screwdriver that tightens to a set turning force, so a terminal can be tightened to the value its maker specifies.", "replace-socket");
  G("ceiling rose|loop-in ceiling rose", "The round fitting on a UK ceiling where the lighting cables are joined and a pendant light hangs. A loop-in rose has a terminal for the permanent lives that carry on to the next light and the switch.", "replace-light-fitting");
  G("switch loop", "In US wiring, a two-conductor cable from a light's box down to its switch: one conductor takes the permanent hot down, the other brings the switched hot back.", "replace-light-fitting");
  G("luminaire", "The standards' word for a complete light fitting: lamp holder, body, any driver or ballast, and its connections.", "replace-light-fitting");
  G("junction box", "A box where cables are joined to each other. It must stay accessible and closed, and it can hold permanently live conductors.", "replace-light-fitting");

  G("stopcock|stop tap|main shutoff valve|main shut-off valve", "The main valve where the water supply enters a home. Closing it (clockwise) stops the mains from feeding every pipe in the house.", "leak-emergency");
  G("cold-water storage cistern|loft tank|cold water tank|storage cistern", "A tank, usually in the loft of older UK homes, that stores mains water and feeds taps, toilets and the hot-water cylinder by gravity.", "leak-emergency");
  G("tank-fed system|indirect system|tank-fed", "A plumbing layout in which the bathroom taps, toilets and hot-water cylinder are fed by gravity from a storage cistern, and only the kitchen cold tap comes straight from the mains.", "leak-emergency");
  G("mains-fed system|mains-fed", "A plumbing layout in which every tap, toilet and the water heater is fed directly from the mains at mains pressure.", "leak-emergency");
  G("isolating valve|service valve", "A small valve on the pipe to one tap, toilet or appliance, so that it can be shut off without turning off the whole house.", "leak-emergency");
  G("immersion heater", "An electric heating element fitted inside a hot-water cylinder or tank.", "leak-emergency");
  G("outside stop tap|curb stop", "The water supplier's valve on the service pipe outside a property, usually under a small cover near the boundary; it needs a special key.", "leak-emergency");
  G("self-amalgamating tape", "A rubber tape that fuses to itself when stretched and wrapped, used for temporary repairs of small pipe leaks.", "leak-emergency");
  G("discharge coefficient", "The fraction of the ideal flow that actually gets through a hole; about 0.6 for a sharp-edged opening.", "leak-emergency");
  G("WaterSafe", "The UK's national register of approved plumbing businesses, whose plumbers are trained in the water fittings rules.", "leak-emergency");
  G("compression tap", "A tap that closes by screwing a rubber washer down onto a brass seat; the handle turns several times from off to fully on.", "dripping-tap");
  G("ceramic-disc tap|ceramic disc tap|ceramic-disc cartridge", "A tap that seals with two polished ceramic discs whose openings line up to let water through; the handle turns only a quarter or half turn.", "dripping-tap");
  G("tap washer", "The rubber disc on the end of a compression tap's spindle that presses onto the seat to stop the water.", "dripping-tap");
  G("headgear|tap headgear", "The removable top part of a tap that holds the spindle and the washer or cartridge, unscrewed with a spanner.", "dripping-tap");
  G("viscosity", "A fluid's resistance to flowing. Water at 50 °C is about half as viscous as water at 10 °C, so it squeezes through small gaps faster.", "dripping-tap");
  G("gland packing", "The seal around a tap's spindle that stops water escaping past the handle when the tap is open.", "dripping-tap");
  G("toilet cistern|toilet tank", "The tank behind or above a toilet that holds the water for one flush.", "running-toilet");
  G("fill valve|float valve|ballcock", "The valve that refills a cistern; a float rising with the water closes it at the set level.", "running-toilet");
  G("flapper|flapper valve", "The rubber flap that seals the outlet at the bottom of a toilet cistern and lifts when you flush.", "running-toilet");
  G("drop valve", "A flush valve lifted straight up by a button or lever, sealing on a rubber washer; allowed in UK cisterns since 2001.", "running-toilet");
  G("flush siphon|siphon cistern", "A flush mechanism shaped like an upside-down U: lifting its diaphragm throws water over the bend and the siphon empties the cistern. It has no seal at the bottom.", "running-toilet");
  G("overflow tube|overflow pipe", "The pipe that carries water away if a cistern fills above its proper level, into the bowl or outside.", "running-toilet");
  G("warning pipe", "An overflow pipe from a cistern whose outlet is placed where a drip is easy to see, often through an outside wall.", "running-toilet");
  G("dye test", "Checking for a leaking flush seal by putting food colouring in the cistern and, without flushing, watching for colour in the bowl after about 10 minutes.", "running-toilet");
  G("P-trap|U-bend|bottle trap|sink trap", "The water-filled bend under a sink, bath or shower that stops drain smells coming back; a common place for blockages, made to be unscrewed by hand.", "blocked-drain");
  G("cup plunger|flange plunger|sink plunger", "A rubber cup on a handle; pushed over a plughole it turns your push into pressure in the water of the drain.", "blocked-drain");
  G("drain snake|drain auger|hand auger", "A long flexible steel cable turned by a handle and fed into a waste pipe to bore into or hook out a blockage.", "blocked-drain");
  G("soil stack|soil and vent pipe", "The vertical pipe that collects waste from toilets, sinks and baths and carries it down to the drain; its top is open to the air as a vent.", "blocked-drain");
  G("lateral drain", "The pipe that carries waste from one property to the public sewer outside the boundary; in England and Wales it has belonged to the sewerage company since 2011.", "blocked-drain");
  G("sodium hydroxide|caustic soda|lye", "A strongly alkaline chemical found in many drain cleaners; it dissolves grease and hair and burns skin and eyes.", "blocked-drain");
  G("fatberg", "A large mass of fat, grease and wet wipes that sets in sewers and blocks them.", "blocked-drain");
  G("U-value|thermal transmittance", "The heat that leaks through one square metre of a wall, roof or window for each degree of temperature difference, in W/(m²·K). Lower is better.", "u-values-heat-loss");
  G("thermal resistance|R-value", "How strongly a layer holds back heat: its thickness divided by its conductivity, in m²K/W (US R-values use ft²·°F·h/Btu, 5.678 times larger).", "u-values-heat-loss");
  G("thermal conductivity|lambda value", "How easily a material conducts heat, in W/(m·K): brick about 0.8, insulation about 0.02–0.04.", "u-values-heat-loss");
  G("surface resistance", "The extra resistance to heat from the thin film of still air on a surface: 0.13 m²K/W inside and 0.04 outside for walls (ISO 6946).", "u-values-heat-loss");
  G("thermal bridge|cold bridge", "A part of a wall or roof, such as a lintel, stud or floor edge, that carries heat around the insulation and makes a cold patch inside.", "u-values-heat-loss");
  G("vapour control layer|vapour barrier|vapor retarder", "A membrane on the warm side of insulation that stops moist room air reaching cold layers inside the wall, where it would condense.", "u-values-heat-loss");
  G("drylining|insulated plasterboard", "Plasterboard fixed over the inside of a wall, often with insulation bonded to its back.", "u-values-heat-loss");
  G("Approved Document L", "The official guidance on how to meet the energy-efficiency part of the Building Regulations in England, including limiting U-values.", "u-values-heat-loss");

  window.GLOSSARY = out;
})();

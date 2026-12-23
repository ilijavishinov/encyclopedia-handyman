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
  G("measurement category|CAT rating", "The rating (CAT II, III or IV) that says which part of an electrical installation a tester can safely be connected to; higher categories withstand bigger voltage surges.", "proving-dead");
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

  window.GLOSSARY = out;
})();

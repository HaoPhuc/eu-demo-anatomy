// EU-DEMO LAR • Public concept studies. A is a drawing choice, U is an open engineering question.
(function(root) {
  const K = MachineData(), { part, sheet } = K;
  const A = 'assumed', U = 'awaiting', D = 'derived';
  const SOURCES = K.sources([
    ['Design point','Definition of an EU-DEMO design point robust to epistemic plasma physics uncertainties','M. Coleman et al. · Nuclear Fusion 65, 036039','https://publikationen.bibliothek.kit.edu/1000180671/158745199#page=17','2025','Table 6, 2024 proposal column. Geometry, nominal pulse, current, fields, temperature and power. The 2017 and 2018 columns describe earlier machines.'],
    ['Magnet supports','Preliminary engineering design of the main structures of the magnet system','D. P. Boso et al. · WPMAG','https://indico.psi.ch/event/18303/contributions/61123/attachments/32733/65940/MAG-S.01.04-T002-D003%20-%202025%20Preliminary%20engineering%20design%20of%20the%20main%20structures%20of%20the%20magnet%20system.pdf#page=16','2026','LAR structural model and slides 16–21. Preload units, tensioning blocks, tie plates, load spreaders and M80 tensioners.'],
    ['PF winding packs','Thermal-hydraulic analysis of the DEMO winding packs (2025)','M. Lewandowska and A. Dembkowska · WPMAG','https://indico.psi.ch/event/18303/contributions/61119/attachments/32640/65724/ML%20Task%20MAG-S.01.03-T031-D001%20IPPLM-IFJ%20TH%20analyses.pdf#page=5','2026','Slides 3–5. EPFL-SPC low-aspect-ratio winding study, conductor type and number of pancakes.'],
    ['Long-leg divertor','Revised divertor design for the new European DEMO LAR reactor','G. Mazzone et al. · IAEA Technical Meeting, Vienna','https://conferences.iaea.org/event/394/contributions/37605/attachments/21354/36662/Revised%20Divertor%20Design%20for%20the%20new%20European%20%E2%80%99DEMO%20LAR%E2%80%99%20.pdf','2025','Table 3 and conclusion for geometry and cassette count. Long-leg CAD, target section, remote handling mass and electromagnetic model for materials.'],
    ['Blanket model','OpenMC based simulations for shutdown dose rate assessment in the DEMO fusion reactor','R. S. Afanasenko et al. · IAEA FEC','https://conferences.iaea.org/event/392/papers/36159/files/13238-Manuscript_Afanasenko_FEC%202025.pdf','2025','Figures 1–3. One LAR sector and a water-cooled lead ceramic breeder option. Irradiation scenario gives the assumed D-T power.'],
    ['Lawson data','Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria','S. E. Wurzel and S. C. Hsu','https://arxiv.org/pdf/2505.03834#page=6','2025','Table I. Experimental reference points for JET, TFTR and EAST.'],
    ['TF conductor','Thermo-hydraulic analysis of the EUROfusion DEMO LAR TF coil','K. Sedlak et al. · CHATS','https://indico.cern.ch/event/1592716/contributions/6845192/attachments/3235125/5768526/_Sedlak_RW.pdf#page=3','2026','Slide 3, 2024 LAR column. Coil count, current, turns, energy and radial build. Slides 8–12 for the react-and-wind cable option.'],
    ['PF layout','PF coil preconceptual design and electromagnetic analysis for the 2024 DEMO baseline','T. Nes et al. · WPMAG','https://indico.psi.ch/event/18303/contributions/61111/attachments/32563/65563/20260114_thnes_PF_coil_preconceptual_design_and_electromagnetic_analysis_for_the_2024_DEMO_baseline.pdf#page=10','2026','Slide 6 names the CS circuits. Slide 10 gives the six winding pack centres and sizes, distinct from the allowable envelopes on slide 3.'],
    ['Radial build','Re-design of EU DEMO with a low aspect ratio','C. Bachmann et al. · Fusion Engineering and Design 204, 114518','https://publikationen.bibliothek.kit.edu/1000171704/153094720#page=7','2024','Sections 3.9–3.10 and 4.4. Inner-leg wedging, spacing assumptions and maintenance routes. Only these concepts are used from the earlier study.']
  ], '2026-12-28');
  SOURCES[5].background=true; // Comparison shots in the Lawson chart only.

  const IDENTITY = {
    name:'EU-DEMO', model:'LAR 2025', kind:'Demonstration tokamak', place:'EUROfusion · Europe',
    intro:'A European power plant concept. Follow the plasma edge to the divertor, or switch off the plasma to see the blanket that would breed tritium.',
    tags:['S1','S4','S5'], drawing:'-1850 -1480 3700 2960',
    line:'EU-DEMO · Low aspect ratio design, 2025. All performance figures are design projections.',
    schematic:'The LAR design point sets the scale. Port shapes, separations and component outlines are schematic. The blanket and coil studies show candidate designs.'
  };
  const GROUPS = [{id:'core',name:'Plasma and blanket'},{id:'magnets',name:'Magnets and supports'},{id:'boundary',name:'Vessel and access'}];
  const VESSEL_VIEW = {label:'Vacuum vessel',parts:['vessel']};
  part('plasma','Plasma','core',1,'#f6509e','Magnetic fields confine deuterium and tritium in a ring. Fusion heats the plasma and sends neutrons into the surrounding blanket.',[
    ['Major radius','8.60 m','S1'],['Aspect ratio','2.8','S1'],['Minor radius','≈ 3.07 m (8.60 ÷ 2.8)',D],
    ['Plasma current','18.79 MA','S1'],['Mean electron temperature','10.93 keV','S1'],['Fusion power','1,652 MW','S1'],['Net electricity','350 MWe','S1'],['Pulse length','2.11 h','S1'],['Fuel scenario','D-T','S5']
  ],'These are projected values. The irradiation study uses 1,651 MW (S5). The glow illustrates the boundary and exhaust legs. No discharge has been observed.','spec');
  sheet('plasma','Plasma boundary',[['Elongation at 95% flux','1.74','S1'],['Triangularity at 95% flux','0.33','S1'],['Safety factor q95','3.60','S1'],['Edge shape','D profile with lower X-point',A]],'The model uses the 95% surface parameters to approximate the edge. The two legs lead to separate targets.');

  for (const [id,side,place] of [['ib','Inboard','between the plasma and the central column'],['ob','Outboard','along the wide outer arc of the plasma']]) {
    part(id,side+' blanket sectors','core',16,'#cf9542','The '+side.toLowerCase()+' blanket sits '+place+'. Neutrons deposit heat here and produce tritium in the lithium-bearing ceramic.',[
      ['Sector angle','22.5°','S5'],['Study sectors','16 (360° ÷ 22.5°)',D],['Concept','Water-cooled lead ceramic breeder','S5'],['Structural material','EUROFER steel','S5'],['Final module count',null,U]
    ],'Each piece groups a sector by location. The layer separation explains the materials in one candidate design. Fabricated modules and water passages would be more complex.');
    sheet(id,'First wall',[['Faces','Plasma','S5'],['Drawn thickness','6 cm',A],['Armour specification',null,U]],'The first wall absorbs surface heat. Neutrons pass into the breeder behind it.');
    sheet(id,'Breeder zone',[['Ceramic','Li₈PbO₆','S5'],['Lithium-6 enrichment','90% in the model','S5'],['Model density','2.74 g/cm³','S5'],['Coolant','Water','S5']],'The gold band groups the ceramic and its cooling spaces.');
    sheet(id,'Back structure',[['Frame','EUROFER','S5'],['Attachment details',null,U]],'The steel structure sits against the vessel side of the blanket.');
  }
  part('divertor','Divertor','core',48,'#60758b','Two rows of tungsten targets intercept plasma exhaust below the X-point. A cassette holds the targets, reflector plates and shielding liner together.',[
    ['Cassettes per sector','3','S4'],['Ring total','48 (3 × 360° ÷ 22.5°)',[D,'S4','S5']],['Inner / outer leg','1.0 / 1.2 m','S4'],['Dry assembly','7,917 kg','S4'],['Design','Long leg','S4']
  ],'Select one cassette to compare the two strike surfaces. The stripes group many smaller plasma-facing units. Service pipes and supports are omitted.');
  for(const side of ['Inner','Outer']) sheet('divertor',side+' target',[['Armour','Tungsten monoblocks','S4'],['Tube','CuCrZr, 12 mm bore, 16 mm outside','S4'],['Copper interlayer','0.5 mm','S4']],'The '+side.toLowerCase()+' exhaust leg meets this inclined target. The tube runs through the blocks and is omitted at this scale.');
  sheet('divertor','Reflector plates',[['Support','EUROFER','S4'],['Sprayed tungsten','≈ 2 mm','S4']],'These surfaces flank the shield between the targets.');
  sheet('divertor','Shielding liner',[['Coating','Plasma-sprayed tungsten','S4'],['Support','EUROFER','S4']],'The liner shields the central portion of the cassette body.');
  sheet('divertor','Cassette body',[['Material in load model','EUROFER97','S4'],['Wishbone support','Ti-6Al-4V','S4']],'The body transfers loads to the vacuum vessel through supports.');

  part('tf','Toroidal field coils','magnets',16,'#c57244','D-shaped magnets encircle the vacuum vessel. Together they produce the field running the long way around the plasma.',[
    ['Coils','16',['S1','S7']],['Field on axis','4.39 T',['S1','S7']],['Turns per coil','138','S7'],['Cable current','85.5 kA','S7'],['Stored energy','4.5 GJ per coil','S7'],['Peak effective field','11.07 T','S7']
  ],'The peak effective field includes the solenoid and poloidal coils. The 10.37 T toroidal peak in S1 is a different quantity. Case plates separate here to expose the winding.');
  sheet('tf','Winding pack',[['Conductor option','React-and-wind Nb₃Sn','S7'],['Radial build','418.3 mm before ground insulation','S7'],['Jacket','Steel','S7']],'The pack follows the D-shaped opening. Individual turns are grouped.');
  sheet('tf','Coil case',[['Inner leg support','Wedged against adjacent coils','S9'],['Final case section',null,U]],'The inner and outer rails represent the case around the winding.');
  sheet('tf','Case faces',[['Split for viewing','Two sides',A],['Closure welds',null,U]],'The faces move along the coil normal to show the section. The case is a permanent structure in service.');

  part('pf','Poloidal field coils','magnets',6,'#368690','Horizontal windings encircle the toroidal magnets. Their currents control the plasma position and shape.',[
    ['Coils','6','S8'],['Superconductor','Niobium-titanium','S3'],['Pancakes, PF1 to PF6','8, 14, 6, 12, 8, 8','S3'],['Turns per pancake','25, 11, 8, 18, 14, 21','S8']
  ],'The model uses the proposed winding pack dimensions. Z measures height above the midplane. The narrow grooves distinguish stacked winding pancakes.','spec');
  sheet('pf','Pancake stack',[['PF1 · R, Z','5.8625, +10.55 m','S8'],['PF2 · R, Z','13.103, +8.86 m','S8'],['PF3 · R, Z','16.92, +2.37 m','S8'],['PF4 · R, Z','17.248, −2.35 m','S8'],['PF5 · R, Z','15.496, −6.27 m','S8'],['PF6 · R, Z','7.0612, −10.62 m','S8']],'Read downward from the upper inboard coil to the lower inboard coil.');

  part('cs','Central solenoid','magnets',5,'#ce8047','Changing the magnetic flux through the centre of the torus induces current in the plasma.',[
    ['Circuits','5','S8'],['Upper pair','CS3U, CS2U','S8'],['Centre','CS1','S8'],['Lower pair','CS2L, CS3L','S8'],['Final winding dimensions',null,U]
  ],'Each piece represents one circuit. Relative heights and bore size are schematic.');
  sheet('cs','Solenoid winding',[['Bore radius drawn','1.18 m',A],['Outer radius drawn','2.63 m',A]],'Precompression units clamp the winding stack from above and below.');
  part('preload','Solenoid supports','magnets',16,'#8094ac','Separate frames squeeze the solenoid stack. The inner and outer ties link the lower block to the middle upper block.',[
    ['Precompression units','16','S2'],['Tensioners per unit','4 × M80 Superbolt','S2'],['Vertical ties per unit','2','S2'],['Applied preload',null,U]
  ],'The model separates the load path into groups. Tensioners are simplified to plain shanks and heads. Threads, stiffeners and jackbolts are omitted.');
  sheet('preload','Tensioners',[['Nominal thread','M80','S2'],['Total','64 (16 × 4)',D],['Torque',null,U]],'The tensioners react between the uppermost block and the block beneath it.');
  sheet('preload','Compression frame',[['Upper blocks','UTB1 and UTB3','S2'],['Compression plates','2','S2']],'The side plates connect the first and third upper blocks around the second block.');
  sheet('preload','Tie frame',[['Ties','Inner and outer','S2'],['End members','UTB2 and lower block','S2']],'The ties carry tension between opposite ends of the solenoid.');
  sheet('preload','Load spreaders',[['Distribution plates','Upper and lower','S2']],'The plates distribute force over the coil ends.');

  part('vessel','Vacuum vessel','boundary',16,'#a8b7c9','A sealed enclosure surrounds the blanket and divertor. Its ports give remote tools access through the magnet array.',[
    ['Vessel in load model','AISI 316 L(N) IG','S4'],['Sector model','22.5°','S5'],['Sections shown','16 (360° ÷ 22.5°)',D],['Inner blanket and vessel','1.37 m in radial study','S9'],['Weld map',null,U]
  ],'The sector boundaries are for study. The shell represents the vessel envelope and includes openings for the three illustrated access routes.');
  sheet('vessel','Vessel envelope',[['Plasma to first wall','150 mm in radial study','S9'],['Thermal shield allowance','≈ 100 mm in radial study','S9']],'These are spacing assumptions from an earlier study. The first gap is measured from the plasma to the first wall.');
  for (const [id,name,role,route,tag] of [
    ['upper','Upper ports','Blanket segments leave through the top of the vessel.','Vertical','S9'],
    ['equator','Equatorial ports','These side penetrations illustrate access for instruments through the gaps between coils.','Horizontal',A],
    ['lower','Lower ports','The inclined path gives remote tools access to the divertor.','10° below horizontal','S4']
  ]) {
    part(id,name,'boundary',16,'#8195ad',role,[['Direction',route,tag],['Ducts drawn','16, one per sector',A],['Port allocation',null,U]],'The opening, collar and closure illustrate a possible interface. The location and function of individual ports remain schematic.');
    sheet(id,'Port extension',[['Direction',route,tag],['Wall build',null,U]],'The hollow extension runs from the vacuum vessel through a gap in the magnet array.');
    sheet(id,'Closure plate',[['Closure system',null,U],['Shape','Conceptual cover',A]],'The plate lifts along the port axis. No seal type or fastening method is implied.');
  }
  const JOINS=K.joins([
    ['plasma','divertor','Field lines beyond the X-point lead to the two vertical targets.','S4'],
    ['plasma','tf','The toroidal field passes through the confined plasma.','S1'],
    ['plasma','pf','The ring currents help shape the plasma boundary.','S8'],
    ['plasma','cs','A changing solenoid current drives the plasma inductively.','S8'],
    ['cs','preload','Load distribution plates bear on both ends of the winding stack.','S2'],
    ['tf','pf','The poloidal windings encircle the TF array.','S8'],
    ['tf','vessel','The D-shaped openings enclose the vessel with space for thermal shielding.','S9'],
    ...['ib','ob'].flatMap(id=>[[id,'vessel','The steel back of the blanket faces the vacuum vessel.','S5'],[id,'plasma','The first wall faces the plasma across a vacuum gap.','S5'],[id,'upper','A vertical route permits blanket replacement.','S9']]),
    ['divertor','vessel','Inboard and wishbone supports transfer cassette loads to the vessel.','S4'],
    ['lower','divertor','The lower access route serves the cassette ring.','S9'],
    ...['upper','equator','lower'].map(id=>[id,'vessel','The port extension meets the opening in the vessel envelope.',A])
  ]);
  const sequence=(...rows)=>({tag:A,steps:rows.map(([say,...subs])=>({say,subs}))});
  const blanket=sequence(['Expose the breeder behind the first wall','First wall'],['Separate the breeder from its steel backing','Breeder zone']);
  const port=sequence(['Move the closure clear of the port','Closure plate']);
  const ORDER={
    divertor:sequence(['Lift the inner target','Inner target'],['Lift the outer target','Outer target'],['Separate the reflector plates','Reflector plates'],['Expose the cassette body','Shielding liner']),
    ib:blanket, ob:blanket, tf:sequence(['Open the case faces for study','Case faces'],['Expose the winding pack','Winding pack']),
    preload:sequence(['Show the tensioners above the frame','Tensioners'],['Separate the compression plates and blocks','Compression frame'],['Show the upper and lower bearing plates','Load spreaders']),
    upper:port,equator:port,lower:port
  };
  const EXAMPLE={part:'divertor',button:'Take a cassette apart'};
  const HEADLINE=K.headline([['plasma','Major radius'],['plasma','Aspect ratio'],['tf','Field on axis'],['plasma','Net electricity','Net target']]);
  const RUN_LEAD='Follow a projected D-T pulse from the magnets to the components that receive the heat.';
  const RUN=[
    {title:'Establish the field',text:'The D-shaped coils produce a toroidal field of 4.39 T at the major radius.',tags:['S1','S7'],go:'part',part:'tf'},
    {title:'Induce current',text:'A change of flux in the solenoid drives current around the plasma ring. The design point calls for 18.79 MA.',tags:['S1','S8'],go:'part',part:'cs'},
    {title:'Shape the edge',text:'The poloidal coils help hold the elongated cross-section and form an X-point below it.',tags:['S4','S8'],go:'part',part:'pf'},
    {title:'Sustain the burn',text:'The design study projects a 2.11-hour pulse. The net electric target accounts for plant conversion and internal demand.',tags:['S1'],go:'home',mode:'cut'},
    {title:'Breed tritium',text:'Neutrons enter the blanket. In this concept, lithium in ceramic breeder material produces tritium and water carries heat away.',tags:['S5'],go:'part',part:'ob'},
    {title:'Handle the exhaust',text:'Particles escaping along the two legs reach tungsten targets. Separate one cassette to locate its shield and reflectors.',tags:['S4'],go:'example'}
  ];
  const HISTORY=[['2017','The earlier baseline used an aspect ratio of 3.1.',['S1']],['2024','The revised design point reduced the aspect ratio to 2.8.',['S1']],['2025','The LAR divertor team selected the long-leg layout.',['S4']]];
  const GLOSSARY=K.glossary(['Divertor','Toroidal','Poloidal','X-point','Strike point','D-T'],[
    ['Inboard','Toward the central column.'],['Outboard','Away from the central column.'],['Blanket','The structure around the plasma that captures heat and breeds tritium.'],['Pancake','A flat, spirally wound layer of a magnet.'],['Aspect ratio','The major radius divided by the horizontal minor radius.'],['LAR','Low aspect ratio.'],['Cassette','A replaceable carrier for divertor targets and shields.'],['EUROFER','A reduced-activation ferritic-martensitic steel.']
  ]);
  const NOT_DRAWN=[['Cryostat and shields','The outer enclosure and insulation are omitted so the magnets stay visible.',A],['Plant systems','Heating, fuel processing, heat exchangers and power conversion lie outside this view.',A],['Detailed hardware','The port seals, welds, coil services, supports between coils and divertor cooling passages require separate drawings.',A],['Blanket internals','The breeder zone groups the ceramic, stiffeners and cooling passages.',A]];
  const LAWSON=K.lawson({source:'S6',refs:['JET 1991','TFTR','EAST'],none:'EU-DEMO is a design study. It has no measured plasma shot to plot.',notes:[['The comparison points are experimental shots from Table I.',['S6']]]});
  const INSTALL={machine:IDENTITY.name,status:'Reference only',rev:'Concept R1',date:'2026-12-28',config:IDENTITY.model,
    note:'Counts refer to the drawing. The separation steps illustrate interfaces. No assembly or maintenance sequence has been approved here.',
    gaps:{any:[['Interface','Released drawing and tolerances'],['Handling','Lift points, mass and clearances'],['Procedure','Approved sequence and acceptance limits']],preload:[['Tensioners','Thread engagement and preload schedule'],['Inspection','Acceptance criteria']]}};
  const HELP=[['Inside a cassette','Choose Take a cassette apart to see the targets and shields. The arrows beside All show one separation at a time.'],['Read the geometry','Angles identify positions in this model. Component colours distinguish systems. All separation distances are illustrative.']];
  root.MACHINE_DOCS={IDENTITY,GROUPS,VESSEL_VIEW,EXAMPLE,HEADLINE,RUN_LEAD,RUN,HISTORY,RUN_NOTES:[],SOURCES,PARTS:K.PARTS,JOINS,ORDER,SUBMAP:K.SUBMAP,SUBDOCS:K.SUBDOCS,GLOSSARY,NOT_DRAWN,LAWSON,INSTALL,HELP};
})(globalThis);

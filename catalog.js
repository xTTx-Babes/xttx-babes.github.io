/*
  xTTx BABES — MASTER INVENTORY
  ==============================
  This is the ONLY file you need to edit when adding normal archive pieces.

  QUICK ADD WORKFLOW
  1) Put your photos in the images/ folder.
  2) Copy one full record below, including the { and }.
  3) Paste it before the final ];
  4) Change the values. Keep quotes and commas exactly as shown.
  5) Save catalog.js and refresh index.html.

  IMPORTANT
  - date must be YYYY-MM-DD (example: 2026-09-24)
  - styles, colors, and prints can contain MORE THAN ONE tag
  - images can contain one photo or many photos
  - use a unique id for every piece
  - leave unknown optional fields as an empty string: ''

  BLANK TEMPLATE — copy this for each new piece:

  {
    id: 'TT-007',
    name: 'Piece Name',
    date: '2026-09-24',
    drop: 'September 2026',
    styles: ['Bodysuit'],
    colors: ['Black', 'Purple'],
    prints: ['Floral'],
    fabric: '',
    fit: '',
    rarity: '1:1',
    status: 'Archived',
    collaboration: '',
    images: ['images/your-photo.jpg'],
    notes: ''
  },
*/

window.CATALOG = [
  {id:'TT-001',name:'Celestial Bloom',date:'2025-08-16',drop:'August 2025',styles:['Bodysuit'],colors:['Black','Cyan','Blue','Gold'],prints:['Celestial'],fabric:'Mesh + specialty textile',fit:'Fitted',rarity:'1:1',status:'Archived',collaboration:'',images:['images/celestial-bloom.png'],notes:'Demo record built from a reference image. Replace with your verified archive metadata.'},
  {id:'TT-002',name:'Petal Scars',date:'2025-06-07',drop:'June 2025',styles:['Bodysuit'],colors:['Black','Pink','Purple','Nude'],prints:['Floral'],fabric:'Mesh + lace',fit:'Fitted',rarity:'1:1',status:'Archived',collaboration:'',images:['images/petal-scars.png'],notes:'Demo record built from a reference image. Replace with your verified archive metadata.'},
  {id:'TT-003',name:'Solar Drift',date:'2025-05-20',drop:'May 2025',styles:['Bodysuit'],colors:['Pink','Orange','Black','Multicolor'],prints:['Abstract'],fabric:'Stretch print + mesh',fit:'Body-skimming',rarity:'1:1',status:'Archived',collaboration:'',images:['images/solar-drift.png'],notes:'Demo record built from a reference image. Replace with your verified archive metadata.'},
  {id:'TT-004',name:'Zebra Lace',date:'2025-04-18',drop:'April 2025',styles:['Long Sleeve'],colors:['Black','White'],prints:['Zebra'],fabric:'Printed mesh + lace',fit:'Fitted',rarity:'1:1',status:'Archived',collaboration:'',images:['images/zebra-lace.png'],notes:'Demo record built from a reference image. Replace with your verified archive metadata.'},
  {id:'TT-005',name:'White Orbit',date:'2025-03-22',drop:'March 2025',styles:['Long Sleeve'],colors:['Black','White'],prints:['Graphic'],fabric:'Mesh',fit:'Fitted',rarity:'1:1',status:'Archived',collaboration:'',images:['images/white-orbit.png'],notes:'Demo record built from a reference image. Replace with your verified archive metadata.'},
  {id:'TT-006',name:'Ultraviolet Lace',date:'2025-02-15',drop:'February 2025',styles:['Top'],colors:['Black','Blue','Purple'],prints:['Abstract'],fabric:'Mesh + lace',fit:'Fitted',rarity:'1:1',status:'Archived',collaboration:'',images:['images/ultraviolet.png'],notes:'Demo record built from a reference image. Replace with your verified archive metadata.'}
];

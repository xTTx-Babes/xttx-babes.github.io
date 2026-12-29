TAINTED THREADS ARCHIVE — HOW TO ADD INVENTORY
================================================

You do NOT need to edit index.html to add a normal piece.

THE TWO THINGS YOU TOUCH:
1. images/      = put your garment photos here
2. catalog.js   = add the piece's information here

ADDING A NEW PIECE
------------------
1. Rename photos something simple, for example:
   2026-09-24-purple-floral-front.jpg
   2026-09-24-purple-floral-back.jpg

2. Copy those photos into the images folder.

3. Open catalog.js in Notepad (Windows) or TextEdit in plain-text mode (Mac).

4. At the top of catalog.js there is a section labeled BLANK TEMPLATE.
   Copy that record and paste it near the bottom of the inventory, BEFORE the final ];

5. Fill in the record and save.

6. Double-click index.html and refresh the browser.

TAGGING
-------
You can give one piece multiple styles, colors, and prints:

styles: ['Bodysuit', 'Long Sleeve'],
colors: ['Black', 'Purple', 'Pink'],
prints: ['Floral', 'Celestial'],

That same piece will appear under every applicable filter.

MULTIPLE PHOTOS
---------------
Add as many as you want:

images: [
  'images/piece-front.jpg',
  'images/piece-back.jpg',
  'images/piece-detail.jpg'
],

The first image is the catalog thumbnail. All images appear when the piece is opened.

DATES
-----
Always use YYYY-MM-DD in the date field. Example:
date: '2026-09-24'

The website uses this to sort pieces and build the year/drop browser automatically.

IMPORTANT
---------
- Every piece needs a unique id.
- Keep quotation marks around text.
- Keep commas between fields and between piece records.
- The six included pieces are DEMO records, not verified archive metadata.
- Make a backup copy of catalog.js occasionally as the archive grows.


NEW SITE PAGES
--------------
piece.html = full individual archive record. It reads ?id=TT-001 from the URL and builds itself from catalog.js. You never create one manually.

drops.html = full chronological drop browser. It also builds itself from catalog.js.

Guide pages now share styles.css, so their design stays consistent with the main archive.

You still only edit catalog.js + images/ when adding normal inventory.


STYLING NOTE
All secondary pages now contain their own embedded copy of the site styling so they render correctly when opened locally after extraction.

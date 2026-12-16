# Content examples (kept here so the pages can stay empty until you post)

Pages with no entries show a single "Nothing posted yet" card. To post, add an entry to the matching array.

## Research (`content/research.js` -> `areas`)
```js
{id:'A', label:'Field', title:'Title of the area', art:'lightcurve', note:'Caption under the figure.', items:['Point one','Point two','Point three']}
```
Available figures: lightcurve, ecg, net, galaxy, cell, dna, and the rest of the gallery pieces.

## Projects (`content/projects.js` -> `items`)
```js
{title:'Project name', status:'Active', desc:'One line about it.', art:'code', href:'https://...'}
```

## Yearly rewind (`content/about.js` -> `rewind.issues`)
```js
{year:'2025', title:'Rewind 2025', href:'assets/rewind/2025.pdf'}
```
Put the PDF in `assets/rewind/`. It then appears on the About page, and the home page strip links to it.

## Writing (`content/writing.js` -> `articles`)
```js
{slug:'my-first-article', date:'2026-01-15', title:'Title', tag:'Notes', summary:'One line.', art:'galaxy', body:['Paragraph one.','Paragraph two.']}
```

## Connect page (`content/connect.js`)
Add one line inside a group (empty groups hide themselves):
```js
{ icon:'code', label:'GitHub', sub:'username', url:'https://github.com/username' }
{ icon:'video', label:'Channel', sub:'YouTube', link:'youtubeEn' }   // link:'key' reuses content/links.js
```
Icons: video mail code chat globe at link pen music camera feed paper (assets/js/icons.js).

## Library (`content/collections.js` -> `library.items`)
```js
{title:'Cosmos', sub:'Carl Sagan', category:'Astronomy', year:'2025', note:'Optional one-line note.', url:'optional link'}
```
Categories, the A-Z index, search and sorting are generated automatically. Preview the design with demo books by typing `goto library-demo` in the shell. The same layout can be reused for Setup & equipment, Fitness and Hobbies by adding another block next to `library`.

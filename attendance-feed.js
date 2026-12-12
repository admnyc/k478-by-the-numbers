// Render only published NYC School Survey percentages.
for (const panel of document.querySelectorAll('[data-families]')) {
  const root = panel.attachShadow({mode:'open'});
  const rows = [['Family–school trust',96,95,95],['Communication',91,93,93],['Family involvement',77,85,84]];
  root.innerHTML = `
    <style>
      :host{display:block;color:#16364a;font:15px/1.4 system-ui;padding:10px}
      strong{font-size:17px} .row{display:grid;grid-template-columns:minmax(125px,1fr) 2fr;align-items:center;gap:8px;margin:7px 0}
      .bar{background:#e5eeef;border-radius:4px;overflow:hidden}
      b{display:block;background:#076963;color:white;text-align:right;padding:1px 7px;box-sizing:border-box}
      small{display:block;color:#415772;font-size:13px}a{color:#005d5a}
      @media(max-width:480px){.row{grid-template-columns:1fr;gap:2px}}
    </style>
    <strong>Relationships with families · Good</strong>
    <small>2024–25 NYC School Survey · Positive responses at K478 and comparison high schools</small>
    ${rows.map(([topic,school,borough,city])=>`
      <div class="row"><span>${topic}</span><div>
      <div class="bar"><b style="width:${school}%">K478 · ${school}%</b></div>
      <small>Brooklyn ${borough}% · NYC ${city}%</small></div></div>`).join('')}
    <a href="https://tools.nycenet.edu/snapshot/2025/14K478/HS/#RF" target="_blank" rel="noopener">NYCPS 2024–25 School Quality Snapshot — K478 ↗</a>`;
}

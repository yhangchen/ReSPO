// On narrow screens, transpose each N block so all four methods stay visible.
const compact = window.matchMedia('(max-width: 850px)');
for (const region of document.querySelectorAll('.table-scroll')) {
  const full = region.querySelector('table');
  const labels = [...full.tHead.rows[0].cells].slice(2);
  const narrow = document.createElement('table');
  narrow.className = 'by-benchmark';
  narrow.append(full.caption.cloneNode(true));
  for (const group of full.tBodies) {
    const body = narrow.createTBody();
    const header = body.insertRow();
    const groupLabel = document.createElement('th');
    groupLabel.scope = 'rowgroup';
    groupLabel.textContent = 'N = ' + group.querySelector('[scope="rowgroup"]').textContent;
    header.append(groupLabel);
    for (const method of group.querySelectorAll('[scope="row"]')) {
      const title = method.cloneNode(true);
      title.scope = 'col';
      header.append(title);
    }
    labels.forEach((label, index) => {
      const row = body.insertRow();
      const title = label.cloneNode(true);
      title.scope = 'row';
      row.append(title);
      for (const source of group.rows) {
        row.append(source.querySelectorAll('td')[index].cloneNode(true));
      }
    });
  }
  const showTable = () => region.replaceChildren(compact.matches ? narrow : full);
  compact.addEventListener('change', showTable);
  showTable();
}

const copyButton = document.querySelector('#citation button');
const citation = document.querySelector('#citation code');
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = 'Copied';
  } catch {
    window.getSelection().selectAllChildren(citation);
    copyButton.textContent = 'Selected for manual copy';
  }
  setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 2500);
});

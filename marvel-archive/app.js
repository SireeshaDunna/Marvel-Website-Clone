// Each record also supplies the palette and emblem for its original cover.
const records = [
  ['Captain America','Characters','Steve Rogers','★','#183d47','#e3be73','A frail volunteer becomes a super-soldier during World War II. His shield protects the people beside him, while his conscience guides him when orders fall short.'],
  ['Spider-Man','Characters','Peter Parker','✳','#b93227','#ffcd88','A bite gives Peter extraordinary reflexes and the ability to cling to walls. Between school, work, and swinging through Queens, he learns the cost of looking away when someone needs help.'],
  ['Black Panther','Characters','T’Challa','◆','#4a3357','#dfb4eb','As king and protector of Wakanda, T’Challa balances the safety of his people with the responsibilities of a nation whose technology could change the world.'],
  ['Iron Man','Movies','2008 · Film','◎','#762f23','#ffd684','Captured far from home, inventor Tony Stark builds a suit to escape. Back home he faces a harder question about who controls the weapons that bear his name.'],
  ['Thor: Ragnarok','Movies','2017 · Film','ϟ','#235051','#fddd6c','Stranded on Sakaar, Thor must find his way back to Asgard as Hela claims the throne. An old ally in the arena complicates his escape.'],
  ['Black Panther','Movies','2018 · Film','◆','#323558','#d1a7df','T’Challa returns home to take the throne. A challenger with ties to Wakanda forces the new king to confront the human cost of isolation.'],
  ['Amazing Fantasy #15','Comics','1962 · First appearance','✳','#933b38','#ffdf9c','Peter Parker makes his debut in a compact origin story about power, pride, and a decision he can never undo.'],
  ['Fantastic Four #1','Comics','1961 · Team debut','④','#285b79','#bddde2','A spaceflight changes four explorers forever. Reed, Sue, Johnny, and Ben must learn to live with their new powers and with one another.'],
  ['Avengers #1','Comics','1963 · Team debut','A','#675121','#f1d58a','Loki’s scheme draws several heroes into the same fight. Their unlikely alliance becomes the foundation of the Avengers.']
];
const el = id => document.getElementById(id);
let saved = [];
try {
  const stored = JSON.parse(localStorage.getItem('marvel-files'));
  if (Array.isArray(stored)) saved = [...new Set(stored.filter(i => Number.isInteger(i) && records[i]))];
} catch { /* Private browsing can disable storage. */ }
let category = 'All', selected = 0;
const dialog = document.querySelector('dialog');
const collection = () => location.hash === '#saved';
function render() {
  el('heading').textContent = collection() ? 'My collection' : 'Explore the archive';
  el('count').textContent = saved.length;
  el('filters').replaceChildren();
  for (const label of ['All','Characters','Movies','Comics']) {
    const button = document.createElement('button');
    button.textContent = label;
    button.setAttribute('aria-pressed', String(category === label));
    button.onclick = () => { category = label; render(); el('filters').children[['All','Characters','Movies','Comics'].indexOf(label)].focus(); };
    el('filters').append(button);
  }
  el('grid').replaceChildren();
  records.forEach(([title,type,sub,icon,bg,ink], i) => {
    if ((collection() && !saved.includes(i)) || (category !== 'All' && type !== category) ||
      !(title+' '+sub).toLowerCase().includes(el('query').value.trim().toLowerCase())) return;
    const card = document.createElement('button');
    card.className = 'card';
    card.style.setProperty('--bg', bg);
    card.style.setProperty('--ink', ink);
    card.innerHTML = '<span class="cover"><small>MARVEL ARCHIVE</small><b aria-hidden="true">'+icon+'</b><em>'+sub+'</em></span><small>'+type+'</small><strong>'+title+' ↗</strong>';
    card.onclick = () => openFile(i);
    el('grid').append(card);
  });
  const total = el('grid').children.length;
  el('status').textContent = total ? total+' files shown' : collection() && !saved.length ? 'Your collection is empty. Open a file in Explore archive and save it here.' : 'No matching files. Try another search or category.';
}
function saveLabel() { el('save').textContent = saved.includes(selected) ? 'Remove from collection' : 'Save to my collection'; }
function openFile(i) {
  selected = i;
  const [title,type,sub,,,,body] = records[i];
  el('detail').innerHTML = '<small>'+type+' / '+sub+'</small><h2 id="dialog-title">'+title+'</h2><p>'+body+'</p>';
  dialog.setAttribute('aria-labelledby','dialog-title');
  saveLabel(); dialog.showModal();
}
el('save').onclick = () => {
  saved = saved.includes(selected) ? saved.filter(i => i !== selected) : [...saved,selected];
  try { localStorage.setItem('marvel-files', JSON.stringify(saved)); } catch {}
  saveLabel(); render();
};
el('feature').onclick = () => openFile(0);
el('query').oninput = render;
function navigate() {
  category = 'All'; el('query').value = ''; render();
  if (location.hash) el('archive').scrollIntoView();
}
window.addEventListener('hashchange',navigate);
navigate();

const titles = [
  ['Iron Man',2008,'iron-man','Tony Stark returns from captivity with an armored suit and a new responsibility for the technology that bears his name.'],
  ['The Avengers',2012,'marvels-the-avengers','Nick Fury brings six very different heroes together when Loki opens a path for an invasion of New York.'],
  ['Black Panther',2018,'black-panther','T’Challa returns to Wakanda to become king. A challenger forces him to reconsider what his country owes the world.'],
  ['Thor: Ragnarok',2017,'thor-ragnarok','Thor finds himself on Sakaar while Hela claims Asgard. Getting home means teaming up with a familiar green gladiator.'],
  ['Avengers: Endgame',2019,'avengers-endgame','The surviving Avengers take one final chance to reverse the damage Thanos left behind.'],
  ['Guardians of the Galaxy',2014,'guardians-of-the-galaxy','A stolen orb brings a thief, an assassin, a warrior, a raccoon, and a tree together on the run.'],
  ['WandaVision',2021,'wandavision/1','Wanda and Vision live inside a changing television sitcom, where the edges of their perfect suburban life begin to unravel.'],
  ['Loki',2021,'loki/1','After escaping with the Tesseract, Loki encounters the Time Variance Authority and a mystery that stretches across timelines.'],
  ['Hawkeye',2021,'hawkeye/1','A Christmas trip to New York takes a turn when Clint Barton crosses paths with young archer Kate Bishop.'],
  ['Ms. Marvel',2022,'ms-marvel/1','Jersey City teenager Kamala Khan discovers powers that connect her love of superheroes with her family history.'],
  ['Moon Knight',2022,'moon-knight/1','Steven Grant finds himself entangled with mercenary Marc Spector and the Egyptian moon god Khonshu.'],
  ['The Falcon and the Winter Soldier',2021,'the-falcon-and-the-winter-soldier/1','Sam Wilson and Bucky Barnes confront the legacy of Captain America as a new threat emerges.']
];
const tracks = [['Portals','Alan Silvestri'],['Marvel Studios Fanfare','Brian Tyler'],['The Avengers','Alan Silvestri'],['Hooked on a Feeling','Blue Swede']];
const id = name => document.getElementById(name);
const dialog = document.querySelector('dialog');
let series = false, page = 0, song = 0;
let selected = 0;
let saved = new Set();
try {
  const previous = JSON.parse(localStorage.getItem('cinema-collection'));
  if (Array.isArray(previous)) saved = new Set(previous);
} catch { /* Storage may be disabled. */ }
function bookmarkLabel() {
  const active = saved.has(titles[selected][2]);
  id('bookmark').textContent = active ? 'Remove from collection' : 'Save to collection';
  id('bookmark').setAttribute('aria-pressed',String(active));
}
id('bookmark').onclick = () => {
  const slug = titles[selected][2];
  if (saved.has(slug)) saved.delete(slug); else saved.add(slug);
  try { localStorage.setItem('cinema-collection',JSON.stringify([...saved])); } catch {}
  bookmarkLabel(); renderCatalog();
};
function showTitle(i) {
  selected=i;
  bookmarkLabel();
  const [title,year,slug,description] = titles[i];
  id('meta').textContent = (i < 6 ? 'MOVIE' : 'SERIES PREMIERE')+' / '+year;
  id('fileTitle').textContent = title;
  id('description').textContent = description;
  id('official').href = 'https://www.marvel.com/'+(i < 6 ? 'movies/' : 'tv-shows/')+slug;
  dialog.showModal();
}
function card(i, feature) {
  const [title,year] = titles[i];
  const button = document.createElement('button');
  button.className = feature ? 'story' : 'poster';
  button.innerHTML = '<img src="assets/p'+i+'.webp" alt=""><small>'+(feature ? 'SPOTLIGHT · ' : '')+year+'</small><strong>'+title+'</strong>';
  button.onclick = () => showTitle(i);
  return button;
}
function renderCatalog() {
  const query = id('query').value.trim().toLowerCase();
  const collection = location.hash === '#collection';
  const items = titles.flatMap(([title,year],i) => (collection ? saved.has(titles[i][2]) : (i >= 6) === series) && (title+' '+year).toLowerCase().includes(query) ? [card(i,false)] : []);
  id('posters').replaceChildren(...items);
  id('empty').textContent = items.length ? '' : collection && !saved.size ? 'Your collection is empty. Open a movie or series and save it here.' : 'No titles match your search.';
  id('collection').setAttribute('aria-pressed',String(collection));
  id('movies').setAttribute('aria-pressed',String(!collection && !series));
  id('series').setAttribute('aria-pressed',String(!collection && series));
}
function route() {
  if (['#movies','#series','#collection'].includes(location.hash)) {
    series = location.hash === '#series'; id('query').value = '';
    id('catalog').scrollIntoView();
  }
  renderCatalog();
}
for (const name of ['movies','series','collection']) id(name).onclick = () => { if (location.hash === '#'+name) route(); else location.hash = name; };
window.addEventListener('hashchange',route);
id('query').oninput = renderCatalog;
id('search').onclick = () => { id('catalog').scrollIntoView(); id('query').focus(); };
function renderPage() {
  id('stories').replaceChildren(...titles.slice(page*4,page*4+4).map((_,i) => card(page*4+i,true)));
  Array.from(id('pages').children).forEach((b,i) => b.setAttribute('aria-pressed',String(i === page)));
}
for (let n=0;n<3;n++) {
  const button=document.createElement('button');button.textContent=n+1;
  button.setAttribute('aria-label','Feature page '+(n+1));button.onclick=()=>{page=n;renderPage();};id('pages').append(button);
}
function selectTrack(index) {
  song=(index+tracks.length)%tracks.length;
  id('track').textContent=tracks[song].join(' · ');
  id('listen').href='https://open.spotify.com/search/'+encodeURIComponent(tracks[song].join(' '));
  Array.from(id('tracks').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===song)));
}
tracks.forEach(([name,artist],i)=>{
  const b=document.createElement('button');b.innerHTML='<span>'+name+'</span><small>'+artist+'</small>';b.onclick=()=>selectTrack(i);id('tracks').append(b);
});
id('prev').onclick=()=>selectTrack(song-1);id('next').onclick=()=>selectTrack(song+1);
route();renderPage();selectTrack(0);

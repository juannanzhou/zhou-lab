const select = selector => document.querySelector(selector);
const menu = select('#toggle');
menu.hidden = false;
document.documentElement.classList.add('js');
const setMenu = open => menu.setAttribute('aria-expanded', String(open));
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
select('nav').onclick = () => setMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const figures = Array.from(document.querySelectorAll('#figures figure'));
let current = 0;
function changeFigure(step) {
  figures[current].hidden = true;
  current = (current + step + figures.length) % figures.length;
  figures[current].hidden = false;
}
select('.controls').hidden = false;
select('#prev').onclick = () => changeFigure(-1);
select('#next').onclick = () => changeFigure(1);
const dialog = select('dialog');
select('#explain').onclick = () => {
  const fig = figures[current];
  const note = fig.querySelector('p').cloneNode(true);
  note.hidden = false;
  select('#fig-title').textContent = fig.querySelector('figcaption').lastChild.textContent.trim();
  select('#enlarged').replaceChildren(fig.querySelector('img').cloneNode(), note);
  dialog.showModal();
};
select('#close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
};

const papers = Array.from(document.querySelectorAll('.paper'));
const filters = document.querySelectorAll('.filters button');
const more = select('.more');
let expanded = false;
let category = 'all';
const limit = 5;
function updatePapers() {
  let count = 0;
  papers.forEach(paper => {
    const matches = category === 'all' || paper.dataset.category === category;
    if (matches) count++;
    paper.hidden = !matches || (!expanded && count > limit);
  });
  more.hidden = count <= limit;
  more.textContent = expanded ? 'Show fewer publications' : 'Show ' + (count - limit) + ' more publications';
  more.setAttribute('aria-expanded', String(expanded));
}
select('.filters').hidden = false;
filters.forEach(filter => filter.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
  category = filter.dataset.category;
  expanded = false;
  updatePapers();
});
more.onclick = () => {
  expanded = !expanded;
  updatePapers();
  if (expanded) papers.filter(paper => !paper.hidden)[limit].focus({preventScroll:true});
  else select('#publications').scrollIntoView();
};
updatePapers();

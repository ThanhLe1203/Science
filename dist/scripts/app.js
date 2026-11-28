for (const quiz of document.querySelectorAll('.quiz')) {
 for (const button of quiz.querySelectorAll('[data-feedback]')) {
  button.addEventListener('click', () => {
   quiz.querySelector('.feedback').textContent = button.dataset.feedback;
  });
 }
}
const pages = [...document.querySelectorAll('main > section')];
function showPage(moveFocus) {
 const id = location.hash.slice(1);
 const current = pages.find(page => page.id === id) || pages[0];
 for (const page of pages) {
  if (page !== current) page.querySelector('dialog[open]')?.close();
  page.hidden = page !== current;
 }
 for (const link of document.querySelectorAll('nav a')) {
  const subject = current.id === 'tieng-anh' ? '#tieng-anh' : current === pages[0] ? '' : '#khoa-hoc';
  if (link.hash === subject) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
 }
 if (moveFocus) {
  const heading = current.querySelector('h1');
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  window.scrollTo(0, 0);
 }
}
window.addEventListener('hashchange', () => showPage(true));
showPage(false);

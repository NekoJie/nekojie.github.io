// Enable the collapsible navigation only when JavaScript is available.
document.documentElement.classList.add('js-enabled');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const currentYear = document.querySelector('#currentYear');
if (currentYear) currentYear.textContent = new Date().getFullYear();
if (menuToggle && navLinks) {
    function closeMenu() {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
            closeMenu();
            menuToggle.focus();
        }
    });
}
// Show an unobtrusive placeholder if a local research photo is not yet available.
document.querySelectorAll('.photo img').forEach(img => {
    const loaded = () => { img.hidden = false; img.parentElement.classList.add('has-image'); };
    const failed = () => { img.hidden = true; img.parentElement.classList.remove('has-image'); };
    img.addEventListener('load', loaded);
    img.addEventListener('error', failed);
    if (img.complete) img.naturalWidth ? loaded() : failed();
});

const burgermenu = document.querySelector('.burger');

const nav = document.querySelector('.navlink');

burgermenu.addEventListener('click', () => {
    burgermenu.classList.toggle('active');
    nav.classList.toggle('active');
} );
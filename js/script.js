"use strict";
//---------------------------blur-header-background-------------------------------
// const header = document.querySelector('.header__container');

// if (header) {
//     const toggleHeaderScroll = () => {
//         header.classList.toggle('is-scrolled', window.scrollY > 40);
//     };

//     toggleHeaderScroll(); // перевіряємо одразу при завантаженні сторінки
//     window.addEventListener('scroll', toggleHeaderScroll, { passive: true });
// }

//----------------------------------------burger-menu--------------------------------------------------

const burger = document.querySelector('.menu__burger-btn');
const menu = document.querySelector('.menu');

burger?.addEventListener('click', () => {
    burger.classList.toggle('burger-active');
    menu?.classList.toggle('menu-is-open');
});
'use strict';
/*Открытие бургер меню*/
let burgerMenu = document.querySelector('.burger-menu');
let burgerOpen = document.querySelector('.burger-icon');
burgerOpen.addEventListener('click', openBurger);
function openBurger() {
    if (burgerMenu.style.display === 'flex') {
        burgerMenu.style.display = 'none';
    } else {
        burgerMenu.style.display = 'flex'
    }
}
/*Закрытие*/
let burgerClose = document.querySelector('.burger-close');
burgerClose.addEventListener('click', closeBurger);
function closeBurger() {
    if (burgerMenu.style.display === 'none') {
        burgerMenu.style.display = 'flex';
    } else {
        burgerMenu.style.display = 'none'
    }
}

$(document).ready(function()
{
    $('.submenu #SanPham').click(function(){
       

        $('html,body').animate({
            scrollTop: $('.product-grid').offset().top - 160,
            
        }, 1000);       
    }); 
});

let target = document.getElementById('main__');

let CartIcon = document.querySelector('.card__cart');
let Closebtn = document.querySelector('.button-container .close-cart-tab');

let BellIcon = document.querySelector('.card__bell');
let BellclostBtn = document.querySelector('.close-bell-tab');

let HeaderCart = document.querySelector('#HeaderCart');
let HearderBell = document.querySelector('#HeaderBell');

CartIcon.addEventListener('click', () =>{
    target.classList.toggle('cart-tab-active');
    if(target.classList.contains('bell-tab-active'))
    {
        target.classList.remove('bell-tab-active');
    }
});
Closebtn.addEventListener('click', () =>{
    target.classList.remove('cart-tab-active');
});

BellIcon.addEventListener('click', ()=>{
    target.classList.toggle('bell-tab-active');
    if(target.classList.contains('cart-tab-active'))
    {
        target.classList.remove('cart-tab-active');
    }
});

BellclostBtn.addEventListener('click', ()=>{
    target.classList.toggle('bell-tab-active');
});

HeaderCart.addEventListener('click',()=>{


    target.classList.toggle('cart-tab-active');
    if(target.classList.contains('bell-tab-active'))
    {
        target.classList.remove('bell-tab-active');
    }
})


HearderBell.addEventListener('click',()=>{

    target.classList.toggle('bell-tab-active');
    if(target.classList.contains('cart-tab-active'))
    {
        target.classList.remove('cart-tab-active');
    }
})



document.querySelector('.card__user').addEventListener('click',()=>{
    window.location.href = '../HTML/login.html';
});
let Popup_wrapper = document.querySelector('.popup_wrapper');
let closeButton_container = document.querySelector('.closeButton_container');

window.onload = function(){
    // $("body").css('overflow','hidden');
    document.querySelector('body').style.overflow = 'hidden';
};

closeButton_container.addEventListener('click',() =>{
    Popup_wrapper.style.display = 'none';
    document.querySelector('body').style.overflow = 'auto';
});


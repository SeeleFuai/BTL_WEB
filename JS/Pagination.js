let thisPage = 1;//mặc định ở trang đầu tiên
let limit = 20;
let list_item = document.querySelectorAll('.product-wrapper');


function loadItem()
{
    // console.log(list_item);
    let Begin = limit * (thisPage - 1);
    let End = limit * thisPage - 1;
    
    list_item.forEach((item,key) => {
        if(key >= Begin && key <= End)
        {
            item.style.display ='flex';
        }
        else item.style.display = 'none';
    });
    Update_Page();
}

function Update_Page()
{
    let count = Math.ceil(list_item.length / limit); //làm tròn lớn nhất
    document.querySelector('.list_page').innerHTML ='';

    {
    let prev_page = document.createElement('li');
    prev_page.classList.add('prev_page')
    prev_page.innerText = "PREV";
    prev_page.setAttribute('onclick',"change_page(" + (thisPage - 1) + ")");
    document.querySelector('.list_page').appendChild(prev_page); 
    }

    for(i = 1; i <= count; i++)
    {

        let new_page_btn = document.createElement('li');
        new_page_btn.innerText = i; 
        new_page_btn.classList.add('page');
        
        if(i == thisPage)
        {
            new_page_btn.classList.add('active');
        }
        new_page_btn.setAttribute('onclick',"change_page(" + i + ")");
        document.querySelector('.list_page').appendChild(new_page_btn);
    }

    {
    let next_page = document.createElement('li');
    next_page.classList.add('next_page')
    next_page.innerText = "NEXT";
    next_page.setAttribute('onclick',"change_page(" + (thisPage + 1) + ")");
    document.querySelector('.list_page').appendChild(next_page);
    }
}

function change_page(i)
{
    
    let count = Math.ceil(list_item.length / limit);
    if(i < 1) i=1;
    if(i > count) i = count;
    thisPage=i;
    loadItem();

    // $(window).scrollTop(scrollTop);
    $('html,body').animate({
        scrollTop: $('.product-grid').offset().top - 160,
        
    }, 1000);


}

loadItem();

let productID = new URLSearchParams(window.location.search).get('id');
let thisProduct = listProducts.filter(item =>{
    return item.id == productID;
})[0];// tại vị trí đầu tiên cũng chính là cái được return;

function ShowProductInfo() 
{ 
    // let detail = document.querySelector('.product-content');

    if(!thisProduct)
    {
        if(!window.location.href.includes('/HTML/Main_theme.html'))
        {
            window.location.href = "/HTML/Main_theme.html";
        }
    }

    document.querySelector('title').innerHTML = thisProduct.name.toUpperCase();

    document.querySelector('.product-content-right').dataset.id = thisProduct.id;
    document.querySelector('.product-content-left img').src = thisProduct.image;
    document.querySelector('.product-title').innerHTML = thisProduct.name.toUpperCase();
    document.querySelector('.current-price').innerHTML = thisProduct.price.toLocaleString() + "đ";
    document.querySelector('.discount').innerHTML = thisProduct.discount;

    document.querySelector('.rating-number').innerHTML = thisProduct.rating;
    document.querySelector('.rating-count').innerHTML = thisProduct.comment + ' Đánh Giá';
    document.querySelector('.sold').innerHTML = thisProduct.sold + "k" + " Đã Bán";
    // document.querySelector('discount').innerHTML = thisProduct.discount;
    // document.querySelector('.rating-stars').innerHTML = function();


    // Item Info
    document.querySelector('#brand').innerHTML = thisProduct.description.info_detail.Thuong_hieu;
    document.querySelector('#expiration_date').innerHTML = thisProduct.description.info_detail.Han_su_dung;
    document.querySelector('#origin').innerHTML = thisProduct.description.info_detail.Xuat_su;
    document.querySelector('#weight').innerHTML = thisProduct.description.info_detail.Trong_luong;
    document.querySelector('#ingredient').innerHTML = thisProduct.description.info_detail.Thanh_phan;
    document.querySelector('#sendfrom').innerHTML = thisProduct.description.info_detail.From;

    // Item describe
    document.querySelector('#describe').innerHTML = thisProduct.description.describe;
}
ShowProductInfo(); 

let SimilarItemList = document.getElementById('SimilarItemList');
productFilter = listProducts.filter(item => item.id != thisProduct.id)
ShowProduct(productFilter,SimilarItemList);

// for the searching
let Input_2 = document.querySelector("input#search_");
Input_2.addEventListener("keyup", function(event) {
    event.preventDefault();
    if (event.key === "Enter") {
        window.location.href='/HTML/Main_theme.html#Home';
        localStorage.setItem('SearchInput',(Input_2.value));
    };
});




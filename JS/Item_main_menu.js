
let list_ = document.getElementById('list');

productFilter = listProducts;//listProducts from database
ShowProduct(productFilter,list_);

function ShowProduct(productFilter,list_)
{
    list_.innerHTML=''; 
    productFilter.forEach((item) => {
        
        let newItem = document.createElement('div');
        newItem.classList.add('product-wrapper');
        newItem.dataset.id = item.id;
        list_.appendChild(newItem);

        let linkItem = document.createElement('a');
        linkItem.href = '../HTML/Item_info.html?id=' + item.id;
        linkItem.classList.add('product-card');

        // create Img
        let newImg = new Image();
        newImg.src = item.image;

        let imgContainer = document.createElement('div');
        imgContainer.classList.add('product_img_a');
        imgContainer.appendChild(newImg);

        linkItem.appendChild(imgContainer);

        // create Item info
        let infoContainer = document.createElement('div');
        infoContainer.classList.add('product_info');

        let productName = document.createElement('div');
        productName.classList.add('product_name');
        productName.innerText = item.name;

        let productInfoContainer = document.createElement('div');
        productInfoContainer.classList.add('p_info');

        let productPrice = document.createElement('div');
        productPrice.classList.add('product_price');
        productPrice.innerText = item.price.toLocaleString();//toLocaleString() làm số có dấu phẩy.
        
        let productSold = document.createElement('div');
        productSold.classList.add('product_sold')
        productSold.innerText = "ĐÃ BÁN: " + item.sold + "k";
        
        let purchase_tag = document.createElement('i');
        purchase_tag.classList.add('bx');
        purchase_tag.classList.add('bx-purchase-tag');

        
        //create button on hovering
        let ItemButtonContainer = document.createElement('div');
        ItemButtonContainer.classList.add('product_info_btn');

        let BuyNowButton = document.createElement('button');
        BuyNowButton.classList.add('BuyNow');
        BuyNowButton.innerText = 'MUA NGAY';

        let AddToCartButton = document.createElement('button');
        AddToCartButton.classList.add('addToCart');
        AddToCartButton.innerText = 'THÊM VÀO GIỎ';



        productPrice.appendChild(purchase_tag);
        
        productInfoContainer.appendChild(productPrice);
        productInfoContainer.appendChild(productSold);
        
        infoContainer.appendChild(productName);
        infoContainer.appendChild(productInfoContainer);
        
        ItemButtonContainer.appendChild(BuyNowButton);
        ItemButtonContainer.appendChild(AddToCartButton);
        
        linkItem.appendChild(infoContainer);

        newItem.appendChild(linkItem);
        newItem.appendChild(ItemButtonContainer);
        
    });
    
}   

function SearchItem() 
{ 
    // console.log("Item Searched");

    //uncheck when searching
    checkbox_array.forEach(ele => {
        ele.checked = false;
    });
    
    productFilter = listProducts.filter(item => {
        console.log(input.value);
        if(input.value != '')
        {
            if(item.name.toLocaleLowerCase().includes(input.value.toLocaleLowerCase()) || item.category.toLocaleLowerCase().includes(input.value.toLocaleLowerCase()))
            {
                return true;
            }
        }
    });
    ShowProduct(productFilter,list_);
    //from pagination.js
    list_item = document.querySelectorAll('.product-wrapper');
    thisPage = 1;
    loadItem();

    // Jquery
    $('html,body').animate({
        scrollTop: $('.product-grid').offset().top - 180,
        
    }, 1000);
}

let input = document.querySelector("#search_");
input.addEventListener("keyup", function(event) {
    event.preventDefault();
    // console.log(window.location.href.hash);
    // console.log("from main page");
    if (event.key === "Enter") {
        SearchItem();
    };

});

let PriceMinIn = document.getElementById('minpriceIn');
let PriceMaxIn = document.getElementById('maxpriceIn');
let SubmitBtn = document.getElementById('PriceSubmit');
// let filter_ = document.querySelector('.filter-container');

SubmitBtn.addEventListener('click',function(event){
    event.preventDefault();
    
    productFilter = productFilter.filter(item => {

        if(PriceMinIn.value != '')
        {
            if(item.price < PriceMinIn.value)
            {
                return false;
            }
        }
        
        if(PriceMaxIn.value != '')
        {
            if(item.price > PriceMaxIn.value)
            {
                return false;
            }
        }
        return true;
    });
    document.getElementById('alert').innerText=''
    
    if(PriceMinIn.value > PriceMaxIn.value && PriceMaxIn.value != '')
    {
        document.getElementById('alert').innerText = "Vui lòng điền khoảng giá phù hợp";
    }

    ShowProduct(productFilter,list_);
    list_item = document.querySelectorAll('.product-wrapper');
    loadItem();

    // Jquery
    $('html,body').animate({
        scrollTop: $('.product-grid').offset().top - 160,
    }, 1000);
});


var checkbox_array = document.querySelectorAll("input[name=category]");
// console.log(checkbox_array);
checkbox_array.forEach(ele => {

    ele.addEventListener("change", function(event) {
        event.preventDefault();
        if (this.checked == true)
        {

            one_checkboxes(ele,checkbox_array);
            // console.log("Checkbox is checked..");
            productFilter = listProducts.filter(item => {
                // console.log(item.category.toLocaleLowerCase());
                if(ele.value.toLocaleLowerCase().includes(item.category.toLocaleLowerCase()))
                {
                    return true;
                }
            });

            ShowProduct(productFilter,list_);
        } 
        else 
        {
            // console.log("Checkbox is not checked..");
            ShowProduct(listProducts,list_);
            // list_item = document.querySelectorAll('.product-card');
            // loadItem();
        }
        
        list_item = document.querySelectorAll('.product-wrapper');
        thisPage=1;
        loadItem();
        
    });
});

function one_checkboxes(element,array)
{
    for (let i = 0; i < array.length; i++) 
    {
        array[i].checked = false; 
    }
    element.checked = true;

    // Jquery
    $('html,body').animate({
        scrollTop: $('.product-grid').offset().top - 160,
    }, 1000);
}


function removeHash() { 
    history.pushState("", document.title, window.location.pathname + window.location.search);
}

if(window.location.hash === '#Home')
{
    let retrieveValue = localStorage.getItem('SearchInput');
    // console.log(retrieveValue);
    productFilter = listProducts.filter(item => {
        if(retrieveValue != '')
        {
            console.log((retrieveValue));
            if(item.name.toLocaleLowerCase().includes(retrieveValue.toLocaleLowerCase()) || item.category.toLocaleLowerCase().includes(retrieveValue.toLocaleLowerCase()))
            {
                return true;
            }
        }
        else
        {
            productFilter = listProducts;
        }
    });
    ShowProduct(productFilter,list_);
    list_item = document.querySelectorAll('.product-wrapper');
    loadItem();
    removeHash();
}



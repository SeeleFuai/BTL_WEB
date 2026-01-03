let ListHTML = document.querySelector('#list');
let ListCartHTML = document.querySelector('.list-cart');
let numberCartspan = document.querySelector('.card__cart span');
let Total = document.querySelector('a.check-out');

let DATABASE = listProducts;
let carts = [];



if(window.location.href.includes('/HTML/Main_theme.html'))
{
    console.log('im in main');
    ListHTML.addEventListener("click", (event) => {
        let posClick = event.target;
        if(posClick.classList.contains('addToCart'))
        {
            // console.log('ok');
            let productID = posClick.parentElement.parentElement.dataset.id;//lấy 1 lần ko được thì 2 lần
            // console.log(productID);
            addToCart(productID);
        }
    });
}
else if(window.location.href.includes('/HTML/Item_info.html'))
{
    console.log('im in side');
    let SimilarItemList = document.querySelector('#SimilarItemList');
    ListHTML = document.querySelector('.product-content-right');

    ListHTML.addEventListener('click',(event)=>{
        let posClick = event.target;
        if(posClick.classList.contains('add-to-cart'))
        {
            let productID = posClick.parentElement.parentElement.dataset.id;
            addToCart(productID);
        }
    });

    SimilarItemList.addEventListener('click', (event)=>{
        let posClick = event.target;
        if(posClick.classList.contains('addToCart'))
        {
            let productID = posClick.parentElement.parentElement.dataset.id;
            addToCart(productID);
        }
    });
}




ListCartHTML.addEventListener('click', (event) =>{
    let posclick = event.target;
    if(posclick.classList.contains('minus') || posclick.classList.contains('plus'))
    {
        let productID = posclick.parentElement.parentElement.dataset.id;
        // console.log(productID);
        let type = "minus";
        if(posclick.classList.contains('plus'))
        {
            type = "plus";
        }
        ChangeQuantity(productID,type);
    }
});


const ChangeQuantity = (productID,type) =>
{
    let PosOfitemIncart = carts.findIndex((value) => value.product_ID == productID);
    if(PosOfitemIncart >= 0)
    {
        switch (type) {
            case 'plus':
                carts[PosOfitemIncart].quantity += 1;
                break;
        
            default:
                let valuechanges = carts[PosOfitemIncart].quantity - 1;
                if(valuechanges > 0)
                {
                    carts[PosOfitemIncart].quantity = valuechanges;
                }
                else
                {
                    carts.splice(PosOfitemIncart,1);
                }
                break;
        };
    }
    DisplayMycart(ListCartHTML);
    SaveMycartToMemory();
}

const addToCart = (productID) =>
{   
    let positionOfThisProdInCart = carts.findIndex((value) => value.product_ID == productID)//return pos of product,else return -1
    if(carts.length <= 0)
    {
        carts = [{
            product_ID: productID,
            quantity: 1,
        }]

    }
    else if(positionOfThisProdInCart < 0)
    {
        carts.push({
            product_ID: productID,
            quantity: 1,
        })
    }
    else
    {
        carts[positionOfThisProdInCart].quantity +=1;
    }
    // console.log(carts);
    SaveMycartToMemory();
    DisplayMycart(ListCartHTML);
}


const DisplayMycart = (lstcart) =>
{
    lstcart.innerHTML='';
    let totalQuantity = 0;
    let totalPrice = 0;
    if(carts.length > 0)
    {
        carts.forEach(item =>{

            totalQuantity += item.quantity;
            let ItemPos = DATABASE.findIndex((value) => value.id == item.product_ID)
            let ItemInfo = DATABASE[ItemPos];

            //container
            let newCartItem = document.createElement('div');
            newCartItem.classList.add('ITEM');
            newCartItem.dataset.id = item.product_ID;
            lstcart.appendChild(newCartItem);

            //img container
            let CartImgContainer = document.createElement('div');
            CartImgContainer.classList.add('ImgContainer');
            let CartImg = new Image();
            CartImg.src = ItemInfo.image;
            

            CartImgContainer.appendChild(CartImg);

            //CartTitle
            let CartTitle = document.createElement('div');
            CartTitle.classList.add('CartTitle');
            CartTitle.innerText = ItemInfo.name;

            //Price
            let Cartprice = document.createElement('div');
            Cartprice.classList.add('CartPrice');
            Cartprice.innerText = (ItemInfo.price * item.quantity).toLocaleString();
            totalPrice += (ItemInfo.price * item.quantity);

            //Quantity
            let product_quantity = document.createElement('div');
            product_quantity.classList.add('quantity');

            let ItemMinus = document.createElement('span');
            ItemMinus.classList.add('minus');
            ItemMinus.innerText = '<';

            let ShowItemNumber = document.createElement('span');
            ShowItemNumber.innerText = item.quantity;
            
            let ItemPlus = document.createElement('span');
            ItemPlus.classList.add('plus');
            ItemPlus.innerText = '>';
            
            product_quantity.appendChild(ItemMinus);
            product_quantity.appendChild(ShowItemNumber);
            product_quantity.appendChild(ItemPlus);


            newCartItem.appendChild(CartImgContainer);
            newCartItem.appendChild(CartTitle);
            newCartItem.appendChild(Cartprice);
            newCartItem.appendChild(product_quantity);
        });
    }
    numberCartspan.innerText = totalQuantity;
    Total.innerText = 'THANH TOÁN:' + totalPrice.toLocaleString();
};



const SaveMycartToMemory = () =>
{
    localStorage.setItem('cart',JSON.stringify(carts));
}

const init_cartList = () =>
{
    console.log('list inited');
    if(!JSON.parse(localStorage.getItem('cart')))
    {
        localStorage.setItem('cart',JSON.stringify(carts));    
    }
    carts =JSON.parse(localStorage.getItem('cart'));
    DisplayMycart(ListCartHTML);
}                                    
init_cartList();


let carts = [];
//get list item
window.onload = function(){
    carts =JSON.parse(localStorage.getItem('cart'));
    console.log(carts);
    DisplayListCard();
}
let ListCartHTML__ = document.querySelector('.ListProduct');
ListCartHTML__.innerHTML = '';

let TotalQuantityHTML = document.querySelector('.totalQuantity');
let TotalPriceHTML = document.querySelector('.totalPrice');

let TotalQuantity = 0;
let TotalPrice = 0;

const DisplayListCard = () =>
{
    if(carts.length >= 0)
    {
        carts.forEach(item =>{

            //
            let PosItemInDATABASE = listProducts.findIndex(Product => Product.id == item.product_ID)
            let ItemInfo = listProducts[PosItemInDATABASE];
            
            let NewItemlst = document.createElement('div');
            NewItemlst.classList.add('Item');

            //
            TotalQuantity += item.quantity;
            TotalPrice += (ItemInfo.price*item.quantity);
            
            //
            let Img = new Image();
            Img.src = ItemInfo.image;

            //
            let ProductInfoContainer = document.createElement('div');
            ProductInfoContainer.classList.add('ProductInfo');

            let ProdName = document.createElement('div');
            ProdName.classList.add('name');
            ProdName.innerText = ItemInfo.name;

            let ProdPrice = document.createElement('div');
            ProdPrice.classList.add('price')
            ProdPrice.innerText = ItemInfo.price;
            
            ProductInfoContainer.appendChild(ProdName);
            ProductInfoContainer.appendChild(ProdPrice);
            
            //
            let ProdQuantity = document.createElement('div');
            ProdQuantity.classList.add('quantity');
            ProdQuantity.innerText = item.quantity;

            let ProdTotalPrice = document.createElement('div');
            ProdTotalPrice.classList.add('totalPrice');
            ProdTotalPrice.innerText = (ItemInfo.price * item.quantity).toLocaleString();
            //
            NewItemlst.appendChild(Img);
            NewItemlst.appendChild(ProductInfoContainer);
            NewItemlst.appendChild(ProdQuantity);
            NewItemlst.appendChild(ProdTotalPrice);
            
            ListCartHTML__.appendChild(NewItemlst);
        });
    };

    TotalQuantityHTML.innerText = TotalQuantity;
    TotalPriceHTML.innerText = TotalPrice.toLocaleString();
};



let UserInput = document.querySelectorAll('.UserInput');
let CheckOutBtn = document.querySelector('.CheckOut');

let PopUpName = document.querySelector('.name');
let PopUpPhonenum = document.querySelector('.phonenumber');
let PopUpAddress = document.querySelector('.address');
let PopUpCity = document.querySelector('.city');
let PopUpPaymenMethod = document.querySelector('.PaymentMethod');

let CitySelection = document.querySelector('#City');
let PaymenMethodSelection = document.querySelector('#PaymentMethod');
document.querySelector('.popup').classList.contains('disable');
CheckOutBtn.addEventListener('click',()=>{

    if(CheckingForm())
    {
        let CitySelectionString = CitySelection.options[CitySelection.selectedIndex].text;
        let PaymentMethodString = PaymenMethodSelection.options[PaymenMethodSelection.selectedIndex].text;
        PopUpName.innerHTML = document.querySelector('#InputName').value;
        PopUpPhonenum.innerHTML = document.querySelector('#InputPhoneNum').value;
        PopUpAddress.innerHTML = document.querySelector('#InputAddress').value;
        PopUpCity.innerHTML = CitySelectionString;
        PopUpPaymenMethod.innerHTML = PaymentMethodString;
        
        document.querySelector('.CheckOut-Container').classList.toggle('blur');
        document.querySelector('.popup').classList.toggle('disable');
        document.querySelector('.popupContainer').classList.toggle('backdrop');
        document.querySelector('.Warnning').innerHTML = '';
    }
    else
    {
        document.querySelector('.Warnning').innerHTML = 'Vui Lòng Điền Đầy Đủ Thông Tin!!';
    }
}); 


let ReturnHomeBtn = document.querySelector('.ReturnToHome');
let CloseBtn = document.querySelector('.close');
ReturnHomeBtn.addEventListener('click',()=>{
    window.location.href = '../HTML/Main_theme.html';
});

CloseBtn.addEventListener('click',()=>{
    document.querySelector('.CheckOut-Container').classList.toggle('blur');
    document.querySelector('.popup').classList.toggle('disable');
    document.querySelector('.popupContainer').classList.toggle('backdrop');
});

const CheckingForm = () =>
{
    let Count = 0;
    UserInput.forEach(Input =>{
        if(Input.value == '')
        {
            // console.log('co cho chuwa nhap');
            // console.log(Input);
            Count += 1;
        }
    });
    if(Count!=0)return false;
    else return true;
}








let ListNotiHTML = document.querySelector('.list-noti');

let ListNoti = [];



if(window.location.href.includes('/HTML/Main_theme.html'))
{
    ListHTML.addEventListener("click", (event) => {
        let posClick = event.target;
        if(posClick.classList.contains('addToCart'))
        {
            let productID = posClick.parentElement.parentElement.dataset.id;
            addnotiItem(productID);
        }
    });
}
else if(window.location.href.includes('/HTML/Item_info.html'))
{
    ListHTML.addEventListener('click',(event)=>{
        let posClick = event.target;
        if(posClick.classList.contains('add-to-cart'))
        {
            let productID = posClick.parentElement.parentElement.dataset.id;
            addnotiItem(productID);

        }
    });

    SimilarItemList.addEventListener('click', (event)=>{
        let posClick = event.target;
        if(posClick.classList.contains('addToCart'))
        {

            let productID = posClick.parentElement.parentElement.dataset.id;
            addnotiItem(productID);

        }
    });
}
const addnotiItem = (productID) =>
{
    ListNoti.push({
        ID: productID,
        Read: false,
    });

    PushNotification();
}

const PushNotification = () =>
{
    ListNotiHTML.innerHTML = '';
    ListNoti.forEach(item =>{
        
        let ItemPos = DATABASE.findIndex(value => value.id == item.ID);
        let ItemInfo = DATABASE[ItemPos];
        
        //
        let NewNotiCard = document.createElement('div');
        NewNotiCard.classList.add('notificationCard');
        if(item.Read == false)
        {
            NewNotiCard.classList.add('unread');
        }
        //
        let Img = new Image();
        Img.src = ItemInfo.image;
        
        //
        let content = document.createElement('p');
        content.innerHTML = 'Sản phẩm ' + ItemInfo.name + ' đã được thêm vào giỏ';
    
        NewNotiCard.appendChild(Img);
        NewNotiCard.appendChild(content);
    
        ListNotiHTML.appendChild(NewNotiCard);
    });
    updateUnreadCard();
    saveNofi();
}

const updateUnreadCard = () =>
{
    let NotiCard = document.querySelectorAll('.notificationCard');
    let unreadMessage = document.querySelectorAll('.unread');
    let NumberNoti = document.querySelector('.card__bell span');
    NumberNoti.innerHTML = unreadMessage.length;
    
    ListNotiHTML.addEventListener('click',(event)=>{
        
        let posClick = event.target;
        posClick.parentElement.classList.remove('unread');
        posClick.parentElement.classList.add('readed');

        NotiCard.forEach((item,index) =>{
            if(item.classList.contains('readed'))
            {
                ListNoti[index].Read = true;
            }
        });
        unreadMessage = document.querySelectorAll('.unread');
        NumberNoti.innerHTML = unreadMessage.length;

        console.log(ListNoti);
        saveNofi();
    });
};

document.querySelector('.MarkAsRead').addEventListener('click',function(){
    console.log('mark')
    let NotiCard = document.querySelectorAll('.notificationCard');
    NotiCard.forEach((item,index) =>{
        if(item.classList.contains('unread'))
        {
            ListNoti[index].Read = true;
        }
    });
    PushNotification();
    saveNofi();
});

document.querySelector('.DeleteAll').addEventListener('click',function(){
    ListNoti = [];
    PushNotification();
    saveNofi();
});

const saveNofi = () =>
{
    console.log('saved');
    localStorage.setItem('notification',JSON.stringify(ListNoti));
}

const init_NotiList = () =>
{
    if(!JSON.parse(localStorage.getItem('notification')))
    {
        localStorage.setItem('notification',JSON.stringify(ListNoti));    
    }
    ListNoti =JSON.parse(localStorage.getItem('notification'));
    PushNotification();
    console.log('inited noti list');
}
init_NotiList();


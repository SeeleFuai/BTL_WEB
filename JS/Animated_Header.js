$(document).ready(function()
{
    $(window).scroll(function()
    {
        if($(this).scrollTop())
        {
            $('header').addClass('sticky');
            $('#back_to_top').fadeIn();
        }
        else
        {
            $('header').removeClass('sticky');
            $('#back_to_top').fadeOut();
        }
    });

    $('#back_to_top').click(function(){
        $('html, body').animate({scrollTop:0},500);//keo len trong 0.5s
    });
});
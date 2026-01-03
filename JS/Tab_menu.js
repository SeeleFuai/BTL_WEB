
$(document).ready(function()
{

  $('.info').hide();
  $('.info:first-child').fadeIn();

  $('#tabmenu li').click(function() 
  {
    $('#tabmenu li').removeClass('active');
    $(this).addClass('active'); // this -> thing we just clicked
    
    let id_tab_content = $(this).children('a').attr('href');
    $('.info').hide();
    $(id_tab_content).fadeIn();
    
    return false; //no refresh page
  });

});

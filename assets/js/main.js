$(window).load(function() {
    $('.carousel').fadeIn(4000);
    $('.overlay').fadeIn(3500);
});

//PRELOADER
//<![CDATA[
$(window).load(function() { // makes sure the whole site is loaded
    $('#status').fadeOut(); // will first fade out the loading animation
    $('#preloader').delay(800).fadeOut('slow'); // will fade out the white DIV that covers the website.
   
})
//]]>

$(document).ready(function () {    
    $(".fancybox").fancybox();
    
    //OUR MENU
    $('.alacarte').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated slideInUp',
        offset: 100,
        repeat: true
    });
    $('.breakfast').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated slideInUp',
        offset: 100,
        repeat: true
    });
    $('.merienda').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated slideInUp',
        offset: 100,
        repeat: true
    });
    $('.dessert').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated slideInUp',
        offset: 100,
        repeat: true
    });
    $('.about .col-md-12').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeIn',
        offset: 20,
        repeat: true
    });
    $('.gallery .instagram').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeIn',
        offset: 100,
        repeat: true
    });
    $('.contact h2').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeInUp',
        offset: 100,
        repeat: true
    });
    $('.contact .location').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeInUp',
        offset: 200,
        repeat: false
    });
    $('.subfooter .col-md-4').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeInUp',
        offset: 100,
        repeat: true
    });
    $('.notfound h1').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated rubberBand',
        offset: 100,
        repeat: true
    });
    $('.notfound p').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeInDown',
        offset: 100,
        repeat: true
    });
    $('.notfound .back').addClass("hidden").viewportChecker({
        classToAdd: 'visible animated fadeInUp',
        offset: 100,
        repeat: true
    });
    
    $('[data-vp-animate]').each(function() {
        var classToAdd = 'visible-o animated '+($(this).data('vp-animate') ? $(this).data('vp-animate') : 'fadeIn');

        $(this).addClass('hidden-o').viewportChecker({
            classToAdd: classToAdd
       });
    });
    
    //html: data-vp-animate="fadeInLeft" data-vp-delay="50" 
});



$(function(){
    $('#yeswecater').modal('hide');
	$('#newsletter').modal('hide');
	$('#menu').modal('hide');
    $('#contact').modal('hide');
	
	$('#menuTab').tab('show')
    
    $('.terms-close').click(function(){
        $('#terms').modal('hide');      
    });
    
//    $('.takeout-close').click(function(){
//        $('#menu').modal('hide');      
//    });
    
    
    //scroll to top script(default for mobile and parallax pages)
	$(document).on( 'scroll', function(){
 
		if ($(window).scrollTop() > 100) {
			$('.scroll-top-wrapper').addClass('show');
		} else {
			$('.scroll-top-wrapper').removeClass('show');
		}
	});
 
	$('.scroll-top-wrapper').on('click', scrollToTop);
});
 
function scrollToTop() {
	verticalOffset = typeof(verticalOffset) != 'undefined' ? verticalOffset : 0;
	element = $('body');
	offset = element.offset();
	offsetTop = offset.top;
	$('html, body').animate({scrollTop: offsetTop}, 500, 'linear');
}

$(function () {
    //humb
    let spBtn = $('.navbtn');
    let humb = $('.humberger-menu');
    spBtn.click(function(){
        spBtn.toggleClass("is-open");
        humb.toggleClass("is-open");
        $('.menu-list').toggleClass("is-open");
        $("body").toggleClass("is-open");
    });
    $('.menu-list a').click(function() {
        spBtn.removeClass("is-open");
        humb.removeClass("is-open");
        $('.menu-list').removeClass("is-open");
        $("body").removeClass("is-open");
    });
    //smoothscroll
    $('a[href^="#"]').click(function(){
        let speed = 500;
        let href = $(this).attr("href");
        let target = $(href == "#" || href == "" ? 'html' : href);
        let position = target.offset().top;
        $('html').animate({scrollTop:position}, speed, 'swing');
        return false;
    });
    $('.accordion_one .accordion_header').click(function(){
        $(this).next('.accordion_inner').slideToggle();
        $(this).toggleClass("open");
    });
});
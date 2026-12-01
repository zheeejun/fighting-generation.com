// scrollbar
$(".headerBarMenuBox").overlayScrollbars({
    className: "os-theme-dark",
    resize: "none",
    sizeAutoCapable: true,
    clipAlways: true,
    normalizeRTL: true,
    paddingAbsolute: false,
    autoUpdate: null,
    autoUpdateInterval: 15,
    updateOnLoad: ["img"],
    nativeScrollbarsOverlaid: {
        showNativeScrollbars: false,
        initialize: true
    },
    overflowBehavior: {
        x: "hidden",
        y: "scroll"
    }
});

// to top
// decide click div outside
$(document).mouseup(function (e) {
    const div = $(".headerBarMenuBox");
    const btn = $(".toTopBtn");
    if(!div.is(e.target) &&
        !div.has(e.target).length &&
        !btn.is(e.target) &&
        !btn.has(e.target).length
    ){
        div.addClass('close');
        btn.addClass('close');
    }

});

// to top view status
$(window).scroll(function(){

    let scrollTop = $(this).scrollTop();

    if(scrollTop > 500) $('.topBtn').fadeIn(500);
    else $('.topBtn').fadeOut(500);
})

// to top
$('.toTopBtn').click(function (){
    $("html, body").animate(
        {scrollTop: 0 },
        {duration: 300});
    return false;
});


$('.headerBarMenuBtn, .navList, .socialDivBtn ').on("click",function (){
    if($('.headerBarMenuBox').hasClass('close')){
        $(this).removeClass('close');
        $('.headerBarMenuBox').removeClass('close');
    }else{
        $(this).addClass('close');
        $('.headerBarMenuBox').addClass('close');
    }
});

// video sound
//     const audioOP = document.createElement("audio");
//     audioOP.src = "/skin/video/op.mp3";
//     audioOP.load();
//     let audioOPStatus = false;
// $('.other_top .social_music').click(function (){
//
//     if($(this).hasClass('on') && !audioOPStatus){
//         $(this).removeClass('on');
//         audioOP.pause();
//         audioOP.loop = false;
//         audioOPStatus = true;
//     }else{
//         audioOP.play();
//         $(this).addClass('on');
//         audioOP.loop = true;
//         audioOPStatus = false;
//     }
//
// });

// // 存值進 localStorage
// function setStorageExpire({ key, value, expire }) {
//     localStorage.setItem(key, JSON.stringify({
//         value, expire
//     }));
// }
//
// // 從 localStorage 取值
// function getStorageExpire({ key }) {
//     const result = JSON.parse(localStorage.getItem(key));
//     const current = new Date().getTime();
//
//     if(!result)  return false;
//
//     // 現在時間小於過期時間，代表還沒過期
//     if(current < result.expire) {
//         return result.value
//     } else {
//         // 大於就是過期
//         localStorage.removeItem(key);
//         return false;
//     }
//
// }
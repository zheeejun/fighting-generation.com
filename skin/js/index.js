(function () {
    'use strict';
    document.querySelector('.loadBg').hidden = true;
    if (window.lozad) window.lozad().observe();
    ['newsBanner', 'roleIntro', 'worldBox', 'gameIntro'].forEach(function (id) {
        var container = document.querySelector('#' + id + ' .swiper-container');
        if (!container || !window.Swiper) return;
        new Swiper(container, {
            loop: true, speed: 500, observer: true, observeParents: true,
            pagination: { el: container.querySelector('.swiper-pagination'), clickable: true },
            navigation: { nextEl: container.querySelector('.swiper-button-next'), prevEl: container.querySelector('.swiper-button-prev') },
            autoplay: id === 'newsBanner' ? { delay: 5000, disableOnInteraction: false } : false
        });
    });
    function play(video) {
        var pending = video.play();
        if (pending) pending.catch(function () {});
    }
    var banner = document.getElementById('bannerOp');
    if (banner) play(banner);
    document.querySelectorAll('.worldVideo').forEach(function (modal) {
        var video = modal.querySelector('video');
        modal.addEventListener('shown.bs.modal', function () { play(video); });
        modal.addEventListener('hidden.bs.modal', function () { video.pause(); });
    });
}());

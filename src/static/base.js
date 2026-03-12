var swiper;
var full = false;

function goFullscreen() {
    if (!full) {
        console.log("going fullscreen")
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        }
        if (!swiper) {
            swiper = new Swiper('.swiper', {
                direction: 'horizontal',
                loop: false
            });
        }
        full = !full;
    }
}


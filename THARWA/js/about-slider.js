const aboutPhotoTrack = document.querySelector(".about-cover-track");
const aboutPreviousPhoto = document.querySelector(".about-cover-prev");
const aboutNextPhoto = document.querySelector(".about-cover-next");
const aboutAutoplayButton = document.querySelector(".about-cover-autoplay");
let aboutAutoplayEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let aboutAutoplayTimer;

function moveAboutPhoto(direction) {
    const slideWidth = aboutPhotoTrack.clientWidth;
    const slideCount = aboutPhotoTrack.children.length;
    const currentSlide = Math.round(aboutPhotoTrack.scrollLeft / slideWidth);
    const nextSlide = (currentSlide + direction + slideCount) % slideCount;

    aboutPhotoTrack.scrollTo({ left: nextSlide * slideWidth });
}

function scheduleAboutAutoplay() {
    window.clearInterval(aboutAutoplayTimer);
    if (aboutAutoplayEnabled && !document.hidden) {
        aboutAutoplayTimer = window.setInterval(() => moveAboutPhoto(1), 2000);
    }
    aboutAutoplayButton.textContent = aboutAutoplayEnabled ? "Pause" : "Play";
}

function browseAboutPhoto(direction) {
    moveAboutPhoto(direction);
    scheduleAboutAutoplay();
}

aboutPreviousPhoto.addEventListener("click", () => browseAboutPhoto(-1));
aboutNextPhoto.addEventListener("click", () => browseAboutPhoto(1));
aboutAutoplayButton.addEventListener("click", () => {
    aboutAutoplayEnabled = !aboutAutoplayEnabled;
    scheduleAboutAutoplay();
});
aboutPreviousPhoto.hidden = false;
aboutNextPhoto.hidden = false;
aboutAutoplayButton.hidden = false;
document.addEventListener("visibilitychange", scheduleAboutAutoplay);
aboutPhotoTrack.addEventListener("pointerup", scheduleAboutAutoplay);
scheduleAboutAutoplay();

aboutPhotoTrack.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        browseAboutPhoto(event.key === "ArrowLeft" ? -1 : 1);
    }
});

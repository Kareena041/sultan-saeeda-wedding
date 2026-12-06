
// WEDDING COUNTDOWN

const weddingDate = new Date("December 25, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        return;
    }

    document.getElementById("days").innerText =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").innerText =
        Math.floor((distance / (1000 * 60)) % 60);

    document.getElementById("seconds").innerText =
        Math.floor((distance / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);


// OPEN INVITATION

function openInvitation() {
    document.getElementById("cover").style.display = "none";
    showPage("details");
}


// COMMON PAGE FUNCTION

function showPage(pageId) {
    const pages = [
        "cover",
        "details",
        "mehndi",
        "haldi",
        "nikah",
        "reception",
        "thankyou"
    ];

    pages.forEach(function(id) {
        document.getElementById(id).style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// EVENT PAGES

function showEvents() {
    showPage("details");
}

function showMehndi() {
    showPage("mehndi");
}

function showHaldi() {
    showPage("haldi");
}

function showNikah() {
    showPage("nikah");
}

function showReception() {
    showPage("reception");
}

function showThankYou() {
    showPage("thankyou");
}

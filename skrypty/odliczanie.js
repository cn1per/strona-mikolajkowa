function odliczanie() {
    let teraz = new Date();
    let rok = teraz.getFullYear();

    let swieta = new Date(rok, 11, 24, 0, 0, 0);

    if (teraz >= swieta) {
        swieta = new Date(rok + 1, 11, 24, 0, 0, 0);
    }

    let roznica = swieta - teraz;

    let dni = Math.floor(roznica / 86400000);
    let godziny = Math.floor((roznica / 3600000) % 24);
    let minuty = Math.floor((roznica / 60000) % 60);
    let sekundy = Math.floor((roznica / 1000) % 60);

    document.getElementById("dni").textContent = dni;
    document.getElementById("godziny").textContent = godziny;
    document.getElementById("minuty").textContent = minuty;
    document.getElementById("sekundy").textContent = sekundy;
}

document.addEventListener("DOMContentLoaded", function() {
    odliczanie();
    setInterval(odliczanie, 1000);
});
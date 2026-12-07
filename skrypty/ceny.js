function pokazCene(cena) {
    document.getElementById("cena-produktu").textContent = cena;
    document.getElementById("okno-ceny").style.display = "flex";
}

function zamknijCene() {
    document.getElementById("okno-ceny").style.display = "none";
}



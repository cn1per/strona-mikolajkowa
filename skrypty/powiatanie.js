
function powitanie() {

    let imie = document.getElementById("imie").value;

    let pomoc = document.getElementById("pomoc").checked;
    let prezent = document.getElementById("prezent").checked;
    let dobro = document.getElementById("dobro").checked;
    let dom = document.getElementById("dom").checked;

    let liczba = 0;

    if (pomoc) liczba++;
    if (prezent) liczba++;
    if (dobro) liczba++;
    if (dom) liczba++;

    if (imie == "") {
        alert("Podaj swoje imie!");
    }
    else {
        alert("Witaj " + imie + "! Zaznaczyles " + liczba + " dobrych uczynkow na 4.");

        if (liczba == 0) {
            alert("Postaraj sie bardziej pomagac innym!");
        }
        else if (liczba == 1) {
            alert("Brawo! Masz jeden dobry uczynek!");
        }
        else if (liczba == 2) {
            alert("Super! Masz dwa dobre uczynki!");
        }
        else if (liczba == 3) {
            alert("Wspaniale! Masz trzy dobre uczynki!");
        }
        else if (liczba == 4) {
            alert("Gratulacje! Jestes pomocnikiem Mikolaja!");
        }
    }
}

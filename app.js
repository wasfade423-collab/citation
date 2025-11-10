let span = document.querySelector("span");
let btn = document.getElementById("btn");
let section = document.querySelector("section");
let citations = [
    "\"Le code est une poésie lisible par les machines.\"",
    "\"La logique est la grammaire de l'intervention.\"",
    "\"On ne cesse jamais vraiment d'apprendre le web.\"",
    "\"Chaque bug est une tanterne qui t'indique le chemin.\"",
    "\"La patience compile tout.\""
]
btn.addEventListener('click', selector);
async function selector() {
    span.textContent = "Chargement...";
    //faire attendre
    await new Promise(resolve => setTimeout(resolve, 1000));

    let div = document.createElement("div");
    let x = Math.floor(Math.random() * (4 - 0 + 1)) + 0;
    div.innerHTML = citations[x];
    div.classList.add("appear");
    section.insertAdjacentElement("afterbegin", div);

    span.textContent = "Cliquez pour génerer une citaion."

}


/*let input = document.getElementById("titre");
let textarrea = document.getElementById("texte");
let submit = document.getElementById("submit");
let table = document.getElementById("tbody");

let section = document.getElementById("div");

submit.addEventListener('click', envoyer);

function envoyer() {
    if (input.value === "" || textarrea.value === "") {
        let error = document.createElement("i");
        error.textContent = "Vous devez remplir!";
        error.style.color = "#8a1a12ff";
        submit.insertAdjacentElement("afterend", error);

    } else {
        let art = document.createElement("article");
        art.innerHTML = "<h2>" + input.value + "</h2>" + "<div>" + textarrea.value + "</div>";
        section.insertAdjacentElement("afterbegin", art);

        let tr = document.createElement("tr"); //ligne declare
        let td1 = document.createElement("td"); //1ere colonne declare
        let td2 = document.createElement("td"); //2e colonne declare
        td1.innerHTML = "<h2>" + input.value + "</h2>";
        td2.innerHTML = "<button id='sup' class='js_btn'>Suprimer</button>";
        tr.insertAdjacentElement("afterbegin", td1);
        tr.insertAdjacentElement("beforeend", td2);
        table.insertAdjacentElement("afterbegin", tr);
        input.value = "";

        textarrea.value = "";
    }
}*/
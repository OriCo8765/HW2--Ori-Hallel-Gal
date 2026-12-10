function createCard(singer) {
    const article = document.createElement("article");
    
    const title = document.createElement("h2");
    title.textContent = singer.name;

    const text = document.createElement("p");
    text.textContent = singer.descripsion;

    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    article.appendChild(title);
    article.appendChild(text);
    article.appendChild(img);

    return article;
}
function showCards(singersToShow) {
    const container = document.getElementById("cards");

    container.innerHTML = "";

    for (let i = 0; i < singersToShow.length; i++) {
        const card = createCard(singersToShow[i]);
        container.appendChild(card);
    }
}

showCards(singers);
const currentYear = new Date().getFullYear();

document.getElementById("btnAll").addEventListener("click", function () {
    showCards(singers);
});

document.getElementById("btnFemale").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "female");
    showCards(filtered);
});

document.getElementById("btnMale").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "male");
    showCards(filtered);
});

document.getElementById("btnUnder30").addEventListener("click", function () {
    const filtered = singers.filter(singer => (currentYear - singer.year) < 30);
    showCards(filtered);
});

document.getElementById("btnMaleOver30").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "male" && (currentYear - singer.year) > 30);
    showCards(filtered);
});

document.getElementById("btnFemaleOver28").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "female" && (currentYear - singer.year) > 28);
    showCards(filtered);
});

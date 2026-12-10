// פונקציה 1: יוצרת כרטיס אחד לזמר אחד
function createCard(singer) {
    // א. הקופסה של הכרטיס
    const article = document.createElement("article");
    
    // ב. כותרת עם שם הזמר
    const title = document.createElement("h2");
    title.textContent = singer.name;

    // ג. פסקה עם התיאור
    const text = document.createElement("p");
    text.textContent = singer.descripsion;

    // ד. תמונה
    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    // ה. מכניסים הכול לתוך ה-article
    article.appendChild(title);
    article.appendChild(text);
    article.appendChild(img);

    return article;
}
// פונקציה 2: מציגה את כל הכרטיסים
function showCards(singersToShow) {
    // א. מוצאים את האלמנט שבו יוצגו הכרטיסים
    const container = document.getElementById("cards");

    // ב. מנקים את מה שהיה בו
    container.innerHTML = "";

    // ג. עוברים על כל זמר, יוצרים לו כרטיס ומכניסים אותו
    for (let i = 0; i < singersToShow.length; i++) {
        const card = createCard(singersToShow[i]);
        container.appendChild(card);
    }
}

// מפעילים את הפונקציה עם כל הזמרים
showCards(singers);
// חישוב השנה הנוכחית
const currentYear = new Date().getFullYear();

// א. כל הזמרים
document.getElementById("btnAll").addEventListener("click", function () {
    showCards(singers);
});

// ב. זמרות בלבד
document.getElementById("btnFemale").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "female");
    showCards(filtered);
});

// ג. זמרים בלבד
document.getElementById("btnMale").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "male");
    showCards(filtered);
});

// ד. מתחת לגיל 30
document.getElementById("btnUnder30").addEventListener("click", function () {
    const filtered = singers.filter(singer => (currentYear - singer.year) < 30);
    showCards(filtered);
});

// ה. זמרים מעל גיל 30
document.getElementById("btnMaleOver30").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "male" && (currentYear - singer.year) > 30);
    showCards(filtered);
});

// ו. זמרות מעל גיל 28
document.getElementById("btnFemaleOver28").addEventListener("click", function () {
    const filtered = singers.filter(singer => singer.gentar === "female" && (currentYear - singer.year) > 28);
    showCards(filtered);
});
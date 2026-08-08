const bmi =
    localStorage.getItem("bmi") || "--";

const calories =
    localStorage.getItem("dailyCalories") || "--";

const water =
    parseInt(localStorage.getItem("water")) || 0;

const streak =
    parseInt(localStorage.getItem("streak")) || 0;

const goal =
    localStorage.getItem("fitnessGoal")
    || "Not selected";


document.getElementById("bmi")
    .innerText = bmi;

document.getElementById("calories")
    .innerText = calories;

document.getElementById("water")
    .innerText = water;

document.getElementById("streak")
    .innerText = streak;

document.getElementById("goal")
    .innerText = goal;


let progress = 0;

if (water >= 8) {
    progress += 25;
}

if (streak > 0) {
    progress += 25;
}

if (bmi !== "--") {
    progress += 25;
}

if (calories !== "--") {
    progress += 25;
}


document.getElementById("progress")
    .style.width = progress + "%";

document.getElementById("progress")
    .innerText = progress + "%";
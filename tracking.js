let water =
    parseInt(localStorage.getItem("water")) || 0;

let meals =
    parseInt(localStorage.getItem("meals")) || 0;

let workouts =
    parseInt(localStorage.getItem("workouts")) || 0;


function updateDisplay() {

    document.getElementById("waterCount")
        .innerText = water;

    document.getElementById("mealTotal")
        .innerText = meals;

    document.getElementById("workoutTotal")
        .innerText = workouts;
}


function addWater() {

    water++;

    localStorage.setItem(
        "water",
        water
    );

    updateDisplay();
}


function addMeal() {

    const calories =
        parseInt(
            document.getElementById("mealCalories").value
        );

    if (!calories) return;

    meals += calories;

    localStorage.setItem(
        "meals",
        meals
    );

    updateDisplay();
}


function addWorkout() {

    const minutes =
        parseInt(
            document.getElementById("workoutMinutes").value
        );

    if (!minutes) return;

    workouts += minutes;

    localStorage.setItem(
        "workouts",
        workouts
    );

    updateDisplay();
}


updateDisplay();
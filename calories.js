function calculateCalories() {

    const age =
        parseFloat(document.getElementById("age").value);

    const weight =
        parseFloat(document.getElementById("weight").value);

    const height =
        parseFloat(document.getElementById("height").value);

    const gender =
        document.getElementById("gender").value;

    const activity =
        parseFloat(document.getElementById("activity").value);

    if (!age || !weight || !height) {

        alert("Please fill all fields.");

        return;
    }

    let bmr;

    if (gender === "male") {

        bmr =
            10 * weight +
            6.25 * height -
            5 * age +
            5;

    } else {

        bmr =
            10 * weight +
            6.25 * height -
            5 * age -
            161;
    }

    const calories =
        Math.round(bmr * activity);

    localStorage.setItem(
        "dailyCalories",
        calories
    );

    document.getElementById("result").innerHTML =
        `<div class="alert alert-success text-center">
            <h4>${calories} Calories/day</h4>
            <p>Estimated daily requirement</p>
        </div>`;
}
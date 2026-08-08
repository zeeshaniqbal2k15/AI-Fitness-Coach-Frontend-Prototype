function calculateBMI() {

    const weight =
        parseFloat(document.getElementById("weight").value);

    const height =
        parseFloat(document.getElementById("height").value);

    if (!weight || !height) {
        alert("Please enter weight and height.");
        return;
    }

    const heightMeter = height / 100;

    const bmi =
        weight / (heightMeter * heightMeter);

    const bmiValue = bmi.toFixed(2);

    let category;

    if (bmi < 18.5) {

        category = "Underweight";

    } else if (bmi < 25) {

        category = "Normal Weight";

    } else if (bmi < 30) {

        category = "Overweight";

    } else {

        category = "Obese";
    }

    localStorage.setItem("bmi", bmiValue);
    localStorage.setItem("bmiCategory", category);

    document.getElementById("result").innerHTML =
        `<div class="alert alert-success text-center">
            <h4>BMI: ${bmiValue}</h4>
            <p>${category}</p>
        </div>`;
}
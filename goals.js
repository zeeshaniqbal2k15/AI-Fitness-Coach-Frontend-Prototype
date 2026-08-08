function selectGoal(goal) {

    localStorage.setItem("fitnessGoal", goal);

    document.getElementById("result").innerHTML =
        `<div class="alert alert-success text-center">
            Selected Goal:
            <strong>${goal}</strong>
        </div>`;
}
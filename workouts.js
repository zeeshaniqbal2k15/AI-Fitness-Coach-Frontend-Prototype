function selectWorkout(plan) {

    localStorage.setItem(
        "workoutPlan",
        plan
    );

    document.getElementById("result").innerHTML =
        `<div class="alert alert-success text-center">
            Selected Workout:
            <strong>${plan}</strong>
        </div>`;
}
let streak =
    parseInt(localStorage.getItem("streak")) || 0;


function displayStreak() {

    document.getElementById("streak")
        .innerText = streak;
}


function completeToday() {

    const today =
        new Date().toISOString().split("T")[0];

    const lastDate =
        localStorage.getItem("lastCompletedDate");

    if (lastDate === today) {

        alert("Today's activity is already completed.");

        return;
    }

    streak++;

    localStorage.setItem(
        "streak",
        streak
    );

    localStorage.setItem(
        "lastCompletedDate",
        today
    );

    displayStreak();
}


function resetStreak() {

    streak = 0;

    localStorage.setItem("streak", 0);

    localStorage.removeItem(
        "lastCompletedDate"
    );

    displayStreak();
}


displayStreak();
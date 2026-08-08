function saveHabits() {

    const habits = {};

    document.querySelectorAll(".habit")
        .forEach(function(item) {

            habits[item.id] = item.checked;

        });

    localStorage.setItem(
        "dailyHabits",
        JSON.stringify(habits)
    );

    document.getElementById("result").innerHTML =
        `<div class="alert alert-success">
            Habits saved successfully!
        </div>`;
}


function loadHabits() {

    const data =
        localStorage.getItem("dailyHabits");

    if (!data) return;

    const habits = JSON.parse(data);

    Object.keys(habits).forEach(function(id) {

        const checkbox =
            document.getElementById(id);

        if (checkbox) {
            checkbox.checked = habits[id];
        }

    });
}

loadHabits();
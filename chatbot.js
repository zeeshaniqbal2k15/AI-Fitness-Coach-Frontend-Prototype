function sendMessage() {

    const input =
        document.getElementById("userInput");

    const message =
        input.value.trim();

    if (!message) {
        return;
    }

    addMessage(message, "user");

    const response =
        getBotResponse(message);

    setTimeout(function() {

        addMessage(response, "bot");

    }, 300);

    input.value = "";
}


function addMessage(message, type) {

    const chatBox =
        document.getElementById("chatBox");

    const div =
        document.createElement("div");

    if (type === "user") {

        div.className = "user-message";

    } else {

        div.className = "bot-message";
    }

    div.innerText = message;

    chatBox.appendChild(div);

    chatBox.scrollTop =
        chatBox.scrollHeight;
}


function getBotResponse(message) {

    message =
        message.toLowerCase();

    if (message.includes("water")) {

        return "Try to drink around 6–8 glasses of water daily, adjusting for your activity and climate.";

    }

    if (
        message.includes("workout") ||
        message.includes("exercise")
    ) {

        return "Try walking, squats, push-ups and light cardio for a beginner workout.";

    }

    if (
        message.includes("weight loss") ||
        message.includes("lose weight")
    ) {

        return "Focus on sustainable eating habits, regular exercise and an appropriate calorie deficit.";

    }

    if (
        message.includes("food") ||
        message.includes("eat")
    ) {

        return "Choose vegetables, fruits, lean protein, whole grains and healthy fats.";

    }

    if (message.includes("bmi")) {

        return "BMI is weight in kilograms divided by height in meters squared.";

    }

    return "I can help with workouts, water, food, BMI and weight-loss questions.";
}
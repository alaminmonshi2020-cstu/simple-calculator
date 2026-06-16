// ===============================
// TAB SWITCHING
// ===============================

function showTab(tabId) {
    const tabs = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");
}

// ===============================
// NORMAL CALCULATOR
// ===============================

function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {

    let display = document.getElementById("display");

    try {
        let result = eval(display.value);
        display.value = result;
    }
    catch (error) {
        display.value = "Error";
    }
}

// ===============================
// AGE CALCULATOR
// ===============================

function calculateAge() {

    let birthDate =
        document.getElementById("birthDate").value;

    if (!birthDate) {
        document.getElementById("ageResult").innerHTML =
            "Please select your birth date";
        return;
    }

    let birth = new Date(birthDate);
    let today = new Date();

    let age =
        today.getFullYear() -
        birth.getFullYear();

    let monthDiff =
        today.getMonth() -
        birth.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 &&
            today.getDate() < birth.getDate())
    ) {
        age--;
    }

    document.getElementById("ageResult").innerHTML =
        `Age: ${age} Years`;
}

// ===============================
// BMI CALCULATOR
// ===============================

function calculateBMI() {

    let weight =
        parseFloat(
            document.getElementById("weight").value
        );

    let height =
        parseFloat(
            document.getElementById("height").value
        );

    if (!weight || !height) {
        document.getElementById("bmiResult").innerHTML =
            "Enter valid values";
        return;
    }

    let bmi =
        (weight / (height * height))
            .toFixed(2);

    let status = "";

    if (bmi < 18.5) {
        status = "Underweight";
    }
    else if (bmi < 25) {
        status = "Normal";
    }
    else if (bmi < 30) {
        status = "Overweight";
    }
    else {
        status = "Obese";
    }

    document.getElementById("bmiResult").innerHTML =
        `BMI: ${bmi} (${status})`;
}

// ===============================
// TEMPERATURE CONVERTER
// ===============================

function convertTemperature() {

    let value =
        parseFloat(
            document.getElementById("tempValue").value
        );

    let type =
        document.getElementById("tempType").value;

    if (isNaN(value)) {
        document.getElementById("tempResult").innerHTML =
            "Enter a valid temperature";
        return;
    }

    let result;

    if (type === "cToF") {
        result = (value * 9 / 5) + 32;
        document.getElementById("tempResult").innerHTML =
            result.toFixed(2) + " °F";
    }
    else {
        result = (value - 32) * 5 / 9;
        document.getElementById("tempResult").innerHTML =
            result.toFixed(2) + " °C";
    }
}

// ===============================
// PERCENTAGE CALCULATOR
// ===============================

function calculatePercentage() {

    let obtained =
        parseFloat(
            document.getElementById("obtainedMarks").value
        );

    let total =
        parseFloat(
            document.getElementById("totalMarks").value
        );

    if (!obtained || !total) {
        document.getElementById("percentageResult").innerHTML =
            "Enter valid marks";
        return;
    }

    let percentage =
        (obtained / total) * 100;

    document.getElementById("percentageResult").innerHTML =
        percentage.toFixed(2) + "%";
}

// ===============================
// UNIT CONVERTER
// ===============================

function convertUnit() {

    let value =
        parseFloat(
            document.getElementById("unitValue").value
        );

    let type =
        document.getElementById("unitType").value;

    if (isNaN(value)) {
        document.getElementById("unitResult").innerHTML =
            "Enter a valid number";
        return;
    }

    let result;

    switch (type) {

        case "mToKm":
            result = value / 1000;
            result += " km";
            break;

        case "kmToM":
            result = value * 1000;
            result += " m";
            break;

        case "kgToG":
            result = value * 1000;
            result += " g";
            break;

        case "gToKg":
            result = value / 1000;
            result += " kg";
            break;

        default:
            result = "Invalid Conversion";
    }

    document.getElementById("unitResult").innerHTML =
        result;
}
function convertTemperature() {

    const temperature = parseFloat(
        document.getElementById("temperature").value
    );

    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;

    const result = document.getElementById("result");

    if (isNaN(temperature)) {
        result.textContent = "Please enter a temperature.";
        return;
    }

    let celsius;

    // Convert input to Celsius
    if (fromUnit === "celsius") {
        celsius = temperature;
    }
    else if (fromUnit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    }
    else if (fromUnit === "kelvin") {
        celsius = temperature - 273.15;
    }

    let convertedTemperature;

    // Convert Celsius to selected unit
    if (toUnit === "celsius") {
        convertedTemperature = celsius;
    }
    else if (toUnit === "fahrenheit") {
        convertedTemperature = (celsius * 9 / 5) + 32;
    }
    else if (toUnit === "kelvin") {
        convertedTemperature = celsius + 273.15;
    }

    result.textContent =
        `${convertedTemperature.toFixed(2)}° ${getUnitSymbol(toUnit)}`;
}


function getUnitSymbol(unit) {

    if (unit === "celsius") {
        return "C";
    }

    if (unit === "fahrenheit") {
        return "F";
    }

    if (unit === "kelvin") {
        return "K";
    }
}
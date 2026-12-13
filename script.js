
const inputEl = document.getElementById("input");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

let errorTimeout;

// Conversion Constant
const POUND_TO_KG = 0.45359237;

// Update Weight Result
function updateResults() {

    const inputValue = inputEl.value.trim();
    const pounds = Number(inputValue);

    // Clear Previous Error Timer
    clearTimeout(errorTimeout);

    // Empty Input Validation
    if (inputValue === "") {
        resultEl.innerText = "0.00";
        errorEl.innerText = "";
        errorEl.style.display = "none";
        return;
    }

    // Invalid Input Validation
    if (!Number.isFinite(pounds) || pounds <= 0) {

        resultEl.innerText = "0.00";

        errorEl.innerText = "⚠ Please enter a valid weight!";
        errorEl.style.display = "block";

        // Automatically Hide Error
        errorTimeout = setTimeout(() => {
            errorEl.style.display = "none";
            errorEl.innerText = "";
        }, 2500);

        return;
    }

    // Hide Error When Input Is Valid
    errorEl.style.display = "none";
    errorEl.innerText = "";

    // Pounds To Kilograms Conversion
    const kilograms = pounds * POUND_TO_KG;

    // Display Converted Result
    resultEl.innerText = kilograms.toFixed(2);

}

// Live Input Conversion
inputEl.addEventListener("input", updateResults);


// Enter Key Support
inputEl.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        updateResults();
    }

});


// Clear Input Function
function clearWeight() {

    clearTimeout(errorTimeout);

    inputEl.value = "";
    resultEl.innerText = "0.00";

    errorEl.innerText = "";
    errorEl.style.display = "none";

    inputEl.focus();

}

// Optional Clear Button Support
const clearBtn = document.getElementById("clearBtn");

if (clearBtn) {
    clearBtn.addEventListener("click", clearWeight);
}

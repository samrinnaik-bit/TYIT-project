const form = document.getElementById("panForm2");

const panYes = document.getElementById("panYes");
const panNo = document.getElementById("panNo");

const previousPanDetails =
    document.getElementById("previousPanDetails");

const previousPanNumber =
    document.getElementById("previousPanNumber");


// Show previous PAN field when Yes is selected

panYes.addEventListener("change", function () {

    previousPanDetails.style.display = "block";

    previousPanNumber.required = true;

});


// Hide previous PAN field when No is selected

panNo.addEventListener("change", function () {

    previousPanDetails.style.display = "none";

    previousPanNumber.required = false;

    previousPanNumber.value = "";

});


// Next button

form.addEventListener("submit", function (event) {

    event.preventDefault();


    // Check source of income

    const income =
        document.querySelectorAll(
            'input[name="income"]:checked'
        );


    if (income.length === 0) {

        alert("Please select your source of income.");

        return;

    }


    // If previous PAN is Yes, check PAN number

    if (panYes.checked) {

        const pan =
            previousPanNumber.value.trim().toUpperCase();


        if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {

            alert("Please enter a valid PAN number.");

            return;

        }

    }


    // Go to next page

    window.location.href = "pan3.html";

});
const form = document.getElementById("dlForm2");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const licenceType = document.getElementById("licenceType").value;
    const vehicleClass = document.getElementById("vehicleClass").value;

    const previousLL = document.querySelector(
        'input[name="previousLL"]:checked'
    );

    const state = document.getElementById("state").value;
    const district = document.getElementById("district").value;


    if (licenceType === "") {
        alert("Please select the type of licence.");
        return;
    }

    if (vehicleClass === "") {
        alert("Please select the vehicle class.");
        return;
    }

    if (!previousLL) {
        alert("Please select whether you have previously obtained a Learner's Licence.");
        return;
    }

    if (state === "") {
        alert("Please select your state.");
        return;
    }

    if (district === "") {
        alert("Please enter your district.");
        return;
    }

    window.location.href = "dl3.html";

});
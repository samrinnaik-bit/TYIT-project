const form = document.getElementById("deathForm2");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const deceasedName =
        document.getElementById("deceasedName").value.trim();

    const deathDate =
        document.getElementById("deathDate").value;

    const deathTime =
        document.getElementById("deathTime").value;

    const gender =
        document.querySelector('input[name="gender"]:checked');

    const deathPlace =
        document.getElementById("deathPlace").value;

    const applicantName =
        document.getElementById("applicantName").value.trim();

    const relationship =
        document.getElementById("relationship").value;

    const mobile =
        document.getElementById("mobile").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const address =
        document.getElementById("address").value.trim();

    const pincode =
        document.getElementById("pincode").value.trim();


    if (deceasedName === "") {
        alert("Please enter the deceased person's full name.");
        return;
    }


    if (deathDate === "") {
        alert("Please select the date of death.");
        return;
    }


    if (deathTime === "") {
        alert("Please select the time of death.");
        return;
    }


    if (!gender) {
        alert("Please select the gender.");
        return;
    }


    if (deathPlace === "") {
        alert("Please select the place of death.");
        return;
    }


    if (applicantName === "") {
        alert("Please enter the applicant's full name.");
        return;
    }


    if (relationship === "") {
        alert("Please select the relationship with the deceased.");
        return;
    }


    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }


    if (
        email !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        alert("Please enter a valid email address.");
        return;
    }


    if (address === "") {
        alert("Please enter the residential address.");
        return;
    }


    if (!/^[0-9]{6}$/.test(pincode)) {
        alert("Please enter a valid 6-digit PIN code.");
        return;
    }


    window.location.href = "death3.html";

});
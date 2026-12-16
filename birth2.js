const form = document.getElementById("birthForm2");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const childName =
        document.getElementById("childName").value.trim();

    const dob =
        document.getElementById("dob").value;

    const gender =
        document.querySelector('input[name="gender"]:checked');

    const birthTime =
        document.getElementById("birthTime").value;

    const birthPlace =
        document.getElementById("birthPlace").value;

    const fatherName =
        document.getElementById("fatherName").value.trim();

    const motherName =
        document.getElementById("motherName").value.trim();

    const mobile =
        document.getElementById("parentMobile").value.trim();

    const email =
        document.getElementById("parentEmail").value.trim();

    const address =
        document.getElementById("address").value.trim();

    const pincode =
        document.getElementById("pincode").value.trim();


    if (childName === "") {

        alert("Please enter the child's full name.");

        return;

    }


    if (dob === "") {

        alert("Please select the date of birth.");

        return;

    }


    if (!gender) {

        alert("Please select the gender.");

        return;

    }


    if (birthTime === "") {

        alert("Please select the time of birth.");

        return;

    }


    if (birthPlace === "") {

        alert("Please select the place of birth.");

        return;

    }


    if (fatherName === "") {

        alert("Please enter the father's name.");

        return;

    }


    if (motherName === "") {

        alert("Please enter the mother's name.");

        return;

    }


    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;

    }


    if (email !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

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


    window.location.href = "birth3.html";

});
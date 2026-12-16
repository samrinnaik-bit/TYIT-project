const form = document.getElementById("raForm1");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const fullName =
        document.getElementById("fullName").value.trim();

    const dob =
        document.getElementById("dob").value;

    const gender =
        document.querySelector('input[name="gender"]:checked');

    const fatherName =
        document.getElementById("fatherName").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const aadhaar =
        document.getElementById("aadhaar").value.trim();

    const address =
        document.getElementById("address").value.trim();

    const state =
        document.getElementById("state").value;

    const district =
        document.getElementById("district").value;

    const taluka =
        document.getElementById("taluka").value.trim();

    const pincode =
        document.getElementById("pincode").value.trim();


    /* Full Name */

    if (fullName === "") {

        alert("Please enter your full name.");

        return;
    }


    /* Date of Birth */

    if (dob === "") {

        alert("Please enter your date of birth.");

        return;
    }


    /* Gender */

    if (!gender) {

        alert("Please select your gender.");

        return;
    }


    /* Parent / Husband Name */

    if (fatherName === "") {

        alert("Please enter Father's / Husband's name.");

        return;
    }


    /* Mobile */

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;
    }


    /* Aadhaar */

    if (!/^[0-9]{12}$/.test(aadhaar)) {

        alert("Please enter a valid 12-digit Aadhaar number.");

        return;
    }


    /* Address */

    if (address === "") {

        alert("Please enter your residential address.");

        return;
    }


    /* State */

    if (state === "") {

        alert("Please select your state.");

        return;
    }


    /* District */

    if (district === "") {

        alert("Please select your district.");

        return;
    }


    /* Taluka */

    if (taluka === "") {

        alert("Please enter your Taluka.");

        return;
    }


    /* PIN Code */

    if (!/^[0-9]{6}$/.test(pincode)) {

        alert("Please enter a valid 6-digit PIN code.");

        return;
    }


    /* Go to Page 2 */

    window.location.href = "ra2.html";

});
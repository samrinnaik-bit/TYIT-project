const form = document.getElementById("dlForm1");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const mobile =
        document.getElementById("mobile").value.trim();

    const pincode =
        document.getElementById("pincode").value.trim();


    /* Check mobile number */

    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;
    }


    /* Check PIN code */

    if (!/^[0-9]{6}$/.test(pincode)) {

        alert("Please enter a valid 6-digit PIN code.");

        return;
    }


    /* Go to Page 2 */

    window.location.href = "dl2.html";

});
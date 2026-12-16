document.getElementById("panForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const aadhaar = document.getElementById("aadhaar").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    // Check Aadhaar number
    if (!/^\d{12}$/.test(aadhaar)) {
        alert("Please enter a valid 12-digit Aadhaar number.");
        return;
    }

    // Check mobile number
    if (!/^\d{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // If everything is valid
    window.location.href = "pan2.html";

});
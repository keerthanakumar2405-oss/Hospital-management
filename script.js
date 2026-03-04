document.getElementById("appointmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;
    const phone = document.getElementById("phone").value;

    // Simple phone validation (10 digits)
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    alert("Appointment Booked Successfully!\n\n" +
          "Name: " + name +
          "\nEmail: " + email +
          "\nPhone: " + phone);

    document.getElementById("appointmentForm").reset();
});
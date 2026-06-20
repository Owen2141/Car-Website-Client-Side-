function ValidateAndCalculate() {
    let carModel = document.getElementById("carModel").value;
    let days = document.getElementById("days").value;
    let assistance = document.getElementById("assistance").checked;
    let ageRadios = document.getElementsByName("age");
    let age = "";

    for (let radio of ageRadios) {
        if (radio.checked) {
            age = radio.value;
        }
    }

    if (carModel === "" || days === "" || age === "") {
        alert("Please check your inputs and try again.");
        return;
    }

    days = parseInt(days);
    carModel = parseInt(carModel);

    if (days <= 0 || days > 30) {
        alert("Number of days must be between 1 and 30.");
        return;
    }

    let total = carModel * days;

    if (assistance) {
        total += 150;
    }

    document.getElementById("result").innerHTML = `
        <h5>Quotation Details:</h5>
        Car cost per day: €${carModel}<br>
        Number of days: ${days}<br>
        Driver age: ${age}<br>
        Roadside Assistance: ${assistance ? "Included (€150)" : "Not Included"}<br>
        <strong>Total Price: €${total}</strong>
    `;
}

function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("Please fill in all fields before sending the form.");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}
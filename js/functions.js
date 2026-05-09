function selectMethod(type, element) {
    methodsItems.forEach(function (item) {
        item.classList.remove("selected");
    });
    element.classList.add("selected");
    if (type === "card") {
        cardDetails.classList.add("active");
    }
    else {
        cardDetails.classList.remove("active");
    }
}


function handlePay() {
    let fullName =
        fullNameInput.value.trim();
    let email =
        emailInput.value.trim();
    if (!fullName || !email) {
        alert("Please fill all fields.");
        return;
    }
    successPopup.classList.add("active");
}
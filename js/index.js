let methodsItems = document.querySelectorAll(".methods .item"),
    cardMethod = document.getElementById("card-method"),
    cashMethod = document.getElementById("cash-method"),
    cardDetails = document.getElementById("cardDetails"),
    fullNameInput = document.getElementById("fullName"),
    emailInput = document.getElementById("email"),
    payBtn = document.querySelector(".pay-btn"),
    successPopup = document.getElementById("successPopup"),
    closePopupBtn = document.getElementById("closePopupBtn");

cardMethod.addEventListener("click", function () {
    selectMethod("card", this);
});

cashMethod.addEventListener("click", function () {
    selectMethod("cash", this);
});


payBtn.addEventListener("click", handlePay);

closePopupBtn.addEventListener("click", function () {
    successPopup.classList.remove("active");
});
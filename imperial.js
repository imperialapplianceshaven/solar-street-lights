// ================================
// FULL ORDER FORM SCRIPT
// ================================

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------
    // ELEMENT SELECTORS
    // -------------------------------
    const priceEl = document.getElementById("currentPrice");
    const oldPriceEl = document.getElementById("oldPrice");
    const quantityInput = document.getElementById("quantity");
    const options = document.querySelectorAll('input[name="Blender Option"]');
    const optionCards = document.querySelectorAll(".product-option-card");
    const form = document.getElementById("orderForm");

    const modal = document.getElementById("customModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalMessage = document.getElementById("modalMessage");
    const modalBtn = document.getElementById("modalBtn");

    // -------------------------------
    // HELPER FUNCTIONS
    // -------------------------------

    function updatePrice(el) {
        if (!el) return;

        const basePrice = Number(el.dataset.price);
        const baseOldPrice = Number(el.dataset.oldPrice);
        const quantity = Number(quantityInput?.value || 1);

        const totalPrice = basePrice * quantity;
        const totalOldPrice = baseOldPrice * quantity;

        priceEl.textContent = "Ksh. " + totalPrice.toLocaleString();
        oldPriceEl.textContent = "Ksh. " + totalOldPrice.toLocaleString();
    }

    function showModal(title, message, type = "success") {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.classList.remove("modal-success", "modal-error");
        modal.classList.add(type === "success" ? "modal-success" : "modal-error");
        modal.classList.add("active");
    }

    function closeModal() {
        modal.classList.remove("active");
    }

    // -------------------------------
    // INITIALIZE STATE
    // -------------------------------
    const checked = document.querySelector('input[name="Blender Option"]:checked');
    if (checked) {
        updatePrice(checked);
        checked.closest(".product-option-card")?.classList.add("active");
    }

    // -------------------------------
    // PRODUCT SELECTION LOGIC
    // -------------------------------
    options.forEach(option => {
        option.addEventListener("change", function () {
            updatePrice(this);

            // Active card UI
            optionCards.forEach(c => c.classList.remove("active"));
            this.closest(".product-option-card")?.classList.add("active");
        });
    });

    optionCards.forEach(card => {
        card.addEventListener("click", () => {
            const input = card.querySelector("input");
            input.checked = true;
            input.dispatchEvent(new Event("change"));
        });
    });

    // -------------------------------
    // QUANTITY CHANGE LOGIC
    // -------------------------------
    if (quantityInput) {
        quantityInput.addEventListener("input", () => {
            const selectedOption = document.querySelector('input[name="Blender Option"]:checked');
            updatePrice(selectedOption);
        });
    }

    // -------------------------------
    // FAQ ACCORDION LOGIC
    // -------------------------------
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        question.addEventListener("click", () => {
            const isOpen = answer.style.maxHeight;
            document.querySelectorAll(".faq-answer").forEach(a => {
                a.style.maxHeight = null;
            });
            if (!isOpen) answer.style.maxHeight = answer.scrollHeight + "px";
        });
    });

    // -------------------------------
    // MODAL BUTTON
    // -------------------------------
    modalBtn.addEventListener("click", closeModal);

    // -------------------------------
    // FORM SUBMISSION LOGIC
    // -------------------------------
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(form);

        const fullname = formData.get("fullname").trim();
        const phone = formData.get("phone").trim();
        const location = formData.get("location").trim();
        const altPhone = formData.get("alternative_phone").trim();
        const quantity = formData.get("quantity").trim();

        const phoneRegex = /^[0-9+\-\s]{7,15}$/;

        // Validation
        if (!fullname || !phone || !location || !quantity || Number(quantity) < 1) {
            showModal("Missing Fields", "Please fill in all required fields and enter a valid quantity.", "error");
            return;
        }

        if (!phoneRegex.test(phone)) {
            showModal("Invalid Phone", "Enter a valid phone number.", "error");
            return;
        }

        if (altPhone && !phoneRegex.test(altPhone)) {
            showModal("Invalid Alternative Phone", "Enter a valid alternative phone number.", "error");
            return;
        }

        // Submit Form
        fetch(form.action, {
            method: "POST",
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                showModal("Success 🎉", "Your order has been submitted successfully!", "success");
                form.reset();

                // Reset price to first product
                const firstOption = document.querySelector('input[name="Blender Option"]:checked');
                if (firstOption) updatePrice(firstOption);
            } else {
                showModal("Submission Failed", "Something went wrong. Please try again.", "error");
            }
        })
        .catch(() => {
            showModal("Network Error", "Check your internet connection and try again.", "error");
        });
    });
});













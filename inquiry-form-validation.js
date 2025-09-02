const inquiryForm = document.getElementById("mw_wp_form_mw-wp-form-908");
const errorMessageByField = {
    type: "区分をご選択ください",
    name: "名前をご入力ください",
    kana: "よみがなをご入力ください",
    email: "メールアドレスをご入力ください",
    tel: "お電話番号をご入力ください",
    inquiry_type: "お問い合わせ内容をご選択ください",
};

if (inquiryForm) {
    console.log("MW WP Form #mw_wp_form_mw-wp-form-908");
    const submitBtn = inquiryForm.querySelector(
        'input[type="submit"][name="submitConfirm"]'
    );
    if (submitBtn) {
        submitBtn.disabled = true;
        inquiryForm.addEventListener("input", validateForm);
        inquiryForm.addEventListener("change", validateForm);
    }
}

function validateForm() {
    console.log("Validating form...");
    // clears old error messages
    inquiryForm
        .querySelectorAll(".mw-error-message")
        .forEach((el) => el.remove());

    let isValid = true;

    const checkedType = inquiryForm.querySelector('input[name="type"]:checked');
    if (!checkedType) {
        isValid = false;
        showError("type", errorMessageByField["type"]);
    }

    // check text fields
    const textFields = ["name", "kana", "email", "tel"];
    textFields.forEach((fieldName) => {
        const input = inquiryForm.querySelector(`input[name="${fieldName}"]`);
        if (input && !input.value.trim()) {
            isValid = false;
            showError(fieldName, errorMessageByField[fieldName] || "必須");
        }
    });

    // check inquiry_type (checkbox)
    const checkedInquiry = inquiryForm.querySelectorAll(
        'input[name="inquiry_type[data][]"]:checked'
    );
    if (!checkedInquiry.length) {
        isValid = false;
        showError("inquiry_type[data][]", errorMessageByField["inquiry_type"]);
    }

    const submitBtn = inquiryForm.querySelector(
        'input[type="submit"][name="submitConfirm"]'
    );
    if (submitBtn) {
        console.log("isValid:", isValid);
        submitBtn.disabled = !isValid;
    }
}

function showError(fieldName, message) {
    const existingError = inquiryForm.querySelector(
        `.mw-error-message[data-for="${fieldName}"]`
    );
    if (existingError) return;

    const error = document.createElement("span");
    error.className = "mw-error-message";
    error.style.color = "red";
    error.innerText = message;
    error.setAttribute("data-for", fieldName);

    const fields = inquiryForm.querySelectorAll(`input[name="${fieldName}"]`);
    if (!fields.length) return;

    const lastField = fields[fields.length - 1];
    if (lastField.type === "radio" || lastField.type === "checkbox") {
        let container = lastField.parentElement;
        while (
            container &&
            container.querySelectorAll(`input[name="${fieldName}"]`).length !==
                fields.length
        ) {
            container = container.parentElement;
        }
        if (!container) container = lastField.parentElement;
        container.appendChild(error);
    } else {
        lastField.insertAdjacentElement("afterend", error);
    }
}

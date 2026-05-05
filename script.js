function toggleDetails(id) {
    const row = document.getElementById(id);

    if (row.classList.contains("open")) {
        row.style.display = "none";
        row.classList.remove("open");
    } else {
        row.style.display = "table-row";
        row.classList.add("open");
    }
}

function updateTotal(totalId, price, qty) {
    const totalBox = document.getElementById(totalId);
    const quantity = parseInt(qty, 10) || 1;
    const total = price * quantity;

    totalBox.textContent = "السعر الكلي: " + total + " ل.س";
}

function submitOrder() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const selectedMeals = document.querySelectorAll(".select-meal:checked");

    if (selectedMeals.length === 0) {
        alert("يرجى اختيار وجبة واحدة على الأقل.");
        return;
    }

    if (name.length < 3) {
        alert("يرجى إدخال الاسم الكامل بشكل صحيح.");
        return;
    }

    const phoneRegex = /^[0-9]+$/;
    if (!phoneRegex.test(phone)) {
        alert("رقم الهاتف يجب أن يحتوي على أرقام فقط.");
        return;
    }

    alert("تم تنفيذ الطلب بنجاح! شكراً لك.");
}

function showForm() {
    const selected = document.querySelectorAll(".select-meal:checked");
    if (selected.length === 0) {
        alert("يجب اختيار وجبة واحدة على الأقل");
        return;
    }

    document.getElementById("orderForm").style.display = "block";
}

function sendOrder() {
    const name = document.getElementById("fullName").value.trim();
    const bank = document.getElementById("bankNumber").value.trim();
    const date = document.getElementById("date").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    const nameRegex = /^[A-Za-z]+ [A-Za-z]+$/;
    const bankRegex = /^[0-9]{6}$/;
    const dateRegex = /^\d{2}-\d{2}-\d{4}$/;
    const mobileRegex = /^(09)[0-9]{8}$/;

    if (name !== "" && !nameRegex.test(name)) {
        alert("الاسم يجب أن يكون أحرف إنكليزية مع فراغ واحد");
        return;
    }

    if (bank === "") {
        alert("رقم الحساب مطلوب");
        return;
    }

    if (!bankRegex.test(bank)) {
        alert("رقم الحساب يجب أن يكون 6 أرقام");
        return;
    }

    if (date !== "" && !dateRegex.test(date)) {
        alert("التاريخ غير صحيح");
        return;
    }

    if (mobile !== "" && !mobileRegex.test(mobile)) {
        alert("رقم الموبايل غير صحيح");
        return;
    }

    calculateBill();
}

function calculateBill() {
    const rows = document.querySelectorAll(".details-row");
    let total = 0;
    let meals = "";

    rows.forEach((row, index) => {
        const checkbox = document.querySelectorAll(".select-meal")[index];
        if (checkbox.checked) {
            const totalText = row.querySelector(".total").textContent;
            const price = parseInt(totalText.match(/\d+/)[0]);
            total += price;
            const mealName =
                row.previousElementSibling.querySelector(
                    "td:nth-child(2)",
                ).textContent;
            meals += mealName + "\n";
        }
    });

    const tax = total * 0.1;
    const final = total + tax;

    alert(
        "الوجبات المختارة:\n" +
            meals +
            "\nالمجموع: " +
            total +
            "\nالضريبة 10%: " +
            tax +
            "\nالمبلغ النهائي: " +
            final,
    );
}

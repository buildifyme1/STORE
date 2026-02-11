

// القائمة المتنقلة للموبايل
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// وظيفة زر واتساب مع طلب العنوان
function orderWhatsApp(productName, price) {
    // طلب العنوان من المستخدم
    const address = prompt("من فضلك أدخل عنوان التوصيل:");

    // التأكد أن المستخدم كتب شيء
    if (!address || address.trim() === "") {
        alert("يجب إدخال عنوان التوصيل لإكمال الطلب.");
        return;
    }

    // إعداد رسالة الطلب
    const phone = "201145320595"; // ضع رقمك هنا بالصيغة الدولية
    const message = `مرحبًا! أريد طلب المنتج: ${productName} بسعر ${price} جنيه.\nعنوان التوصيل: ${address}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // فتح واتساب
    window.open(url, "_blank");
}

// إنشاء Overlay عند تحميل الصفحة
const overlay = document.createElement('div');
overlay.classList.add('img-overlay');
document.body.appendChild(overlay);

// عند الضغط على أي صورة
document.querySelectorAll('.zoom-img').forEach(img => {
    img.addEventListener('click', () => {
        overlay.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
        overlay.style.display = 'flex';
    });
});

// إغلاق Overlay عند الضغط عليه
overlay.addEventListener('click', () => {
    overlay.style.display = 'none';
});

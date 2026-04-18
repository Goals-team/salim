// وظيفة الانتقال بين الصفحات
function nextStep(stepNumber) {
    // التأكد من ملء البيانات قبل الانتقال
    if(stepNumber === 2 && document.getElementById('reportName').value === "") {
        alert("لطفاً، أدخل اسم البلاغ أولاً");
        return;
    }

    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    document.getElementById('step' + stepNumber).classList.add('active');
}

// تحديد الموقع الجغرافي الحقيقي
let userLocation = "غير محدد";

function getLocation() {
    const status = document.getElementById('location-status');
    if (navigator.geolocation) {
        status.innerHTML = "جاري الاتصال بالأقمار الصناعية... 🛰️";
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            userLocation = `https://www.google.com/maps?q=${lat},${lon}`;
            status.innerHTML = "تم تحديد موقعك بدقة ✅";
            status.style.color = "green";
        }, () => {
            status.innerHTML = "فشل التحديد. تأكد من تشغيل الـ GPS";
            status.style.color = "red";
        });
    }
}

// اختيار نوع البلاغ
function selectType(type) {
    document.getElementById('emergencyType').value = type;
    document.querySelectorAll('.card').forEach(card => card.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
}

// إرسال البيانات "الحقيقي"
function submitReport() {
    const btn = document.getElementById('submit-btn');
    const type = document.getElementById('emergencyType').value;

    if (!type) {
        alert("الرجاء اختيار نوع الحالة (حادث أو حريق)");
        return;
    }

    // تعطيل الزر فوراً لمنع التكرار (كما طلبت في ملاحظاتك الورقية)
    btn.disabled = true;
    btn.innerHTML = "جاري إرسال البلاغ فوراً...";

    // تجميع البيانات لإرسالها
    const data = {
        name: document.getElementById('reportName').value,
        lastName: document.getElementById('lastName').value,
        civilId: document.getElementById('civilId').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('location').value,
        gps: userLocation,
        type: type,
        time: new Date().toLocaleString()
    };

    console.log("بيانات البلاغ الجاهزة للإرسال:", data);

    // هنا نستخدم fetch لإرسالها لسيرفر (مثال لخدمة مجانية)
    fetch('https://formspree.io/f/your_id', { // استبدل your_id بمعرف خدمة الإرسال
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        alert("✅ تم إرسال بلاغك بنجاح. المساعدة في طريقها إليك.");
        window.location.reload();
    }).catch(error => {
        // في حال عدم وجود انترنت، سيظهر هذا التنبيه
        alert("خطأ: تأكد من اتصالك بالإنترنت وحاول مرة أخرى.");
        btn.disabled = false;
        btn.innerHTML = "إرسال البلاغ الآن";
    });
}
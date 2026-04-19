let selectedEmergency = "";
let userCoordinates = "";

// الانتقال بين الصفحات
function nextStep(step) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById('step' + step).classList.add('active');
}

// التعامل مع الضغط على نوع الحالة
function handleEmergency(type) {
    selectedEmergency = type;
    
    // تمييز البطاقة المختارة
    document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    if(type === 'حادث') document.getElementById('card-accident').classList.add('selected');
    if(type === 'حريق') document.getElementById('card-fire').classList.add('selected');

    // طلب الموقع فوراً عند الاختيار
    const locText = document.getElementById('location-text');
    locText.innerHTML = "جاري تحديد موقعك الآن... ⌛";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                userCoordinates = `${pos.coords.latitude},${pos.coords.longitude}`;
                locText.innerHTML = "✅ تم تحديد الموقع بنجاح. يمكنك الإرسال الآن.";
                locText.style.color = "green";
                document.getElementById('final-submit').style.display = "block";
            },
            (err) => {
                locText.innerHTML = "❌ فشل تحديد الموقع. يرجى تفعيل الـ GPS.";
                locText.style.color = "red";
            }
        );
    }
}

// الإرسال النهائي للجهة المختصة
function finalSend() {
    const btn = document.getElementById('final-submit');
    btn.disabled = true;
    btn.innerHTML = "جاري الإرسال الفوري...";

    // تجميع البيانات الكاملة
    const report = {
        fullName: document.getElementById('firstName').value + " " + document.getElementById('lastName').value,
        civilId: document.getElementById('civilId').value,
        phone: document.getElementById('phone').value,
        house: document.getElementById('houseNum').value,
        city: document.getElementById('city').value,
        emergencyType: selectedEmergency,
        locationLink: `https://www.google.com/maps?q=${userCoordinates}`
    };

    console.log("تم إرسال البلاغ:", report);

    // محاكاة إرسال حقيقي (يمكن ربطها بـ API)
    setTimeout(() => {
        alert(`تم إرسال بلاغ (${selectedEmergency}) بنجاح!\nالجهة المختصة في طريقها إليك.`);
        window.location.reload(); 
    }, 2000);
}

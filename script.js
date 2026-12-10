/* الإعدادات */
var SETTINGS = {
  whatsapp: "201000000000",
  defaultMessage: "السلام عليكم، عايز أحجز ترابيزة في كافيه ١٩٥٢",
  creditUrl: "https://ziad-elsayad.pages.dev/"
};

/* مواعيد العمل بالساعات العشرية: [وقت الفتح، وقت القفل]
   الفهرسة زي جافاسكريبت: 0 = الأحد … 6 = السبت
   القفل بعد نص الليل بيتكتب أكبر من 24 (مثال: 25 = 1 بالليل) */
var HOURS = {
  0: [7.5, 24],   // الأحد
  1: [7.5, 24],   // الاتنين
  2: [7.5, 24],   // التلات
  3: [7.5, 24],   // الأربع
  4: [7.5, 24],   // الخميس
  5: [9, 25],     // الجمعة
  6: [7.5, 24]    // السبت
};

/* لينكات الواتساب */
function whatsappLink(message) {
  return "https://wa.me/" + SETTINGS.whatsapp +
    "?text=" + encodeURIComponent(message || SETTINGS.defaultMessage);
}

document.querySelectorAll("[data-wa]").forEach(function (el) {
  el.setAttribute("href", whatsappLink(el.getAttribute("data-wa")));
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

/* لينك البورتفوليو في الفوتر */
document.querySelectorAll("[data-credit]").forEach(function (el) {
  el.setAttribute("href", SETTINGS.creditUrl);
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

/* فاتح ولا مقفول */
function decimalHour(date) {
  return date.getHours() + date.getMinutes() / 60;
}

function updateStatus() {
  var badge = document.getElementById("status");
  if (!badge) return;

  var now = new Date();
  var today = HOURS[now.getDay()];
  var hour = decimalHour(now);

  var open = hour >= today[0] && hour < today[1];
  // لو الوقت بعد نص الليل وقبل وقت القفل بتاع امبارح (الجمعة مثلاً)
  var yesterday = HOURS[(now.getDay() + 6) % 7];
  if (!open && hour < yesterday[1] - 24) {
    open = true;
  }

  badge.classList.toggle("is-open", open);
  badge.classList.toggle("is-closed", !open);
  badge.querySelector(".status__text").textContent = open
    ? "فاتحين دلوقتي · لحد " + closeLabel(today[1])
    : "مقفولين · بنفتح " + openLabel(today[0]);
}

function closeLabel(value) {
  var h = value % 24;
  if (h === 24 || h === 0) return "١٢ بالليل";
  if (h === 25 || h === 1) return "١ بالليل";
  return toArabicDigits(Math.floor(h)) + " بالليل";
}

function openLabel(value) {
  var h = Math.floor(value);
  var m = Math.round((value - h) * 60);
  return toArabicDigits(h) + (m ? ":" + toArabicDigits(m) : "") + " الصبح";
}

function toArabicDigits(number) {
  return String(number).replace(/[0-9]/g, function (d) {
    return "٠١٢٣٤٥٦٧٨٩"[d];
  });
}

/* تمييز يوم النهاردة في الجدول */
document.querySelectorAll(".hours tr").forEach(function (row) {
  if (Number(row.getAttribute("data-day")) === new Date().getDay()) {
    row.classList.add("is-today");
  }
});

updateStatus();
setInterval(updateStatus, 60 * 1000);

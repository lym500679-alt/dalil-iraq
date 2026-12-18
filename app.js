
"use strict";

/* =================================
   DAL | دليل العراق السياحي
   الإصدار المحسّن
================================= */

/* المحافظات العراقية */

const governorates = [
  ["بغداد", "العاصمة العراقية ومركز التاريخ والحياة الحديثة.", "baghdad.jpg"],
  ["البصرة", "مدينة شط العرب والموانئ والتراث البحري.", "basra.jpg"],
  ["نينوى", "أرض نينوى والموصل وآثار الحضارات القديمة.", "nineveh.jpg"],
  ["أربيل", "مدينة القلعة التاريخية والطبيعة الجبلية.", "erbil.jpg"],
  ["السليمانية", "مدينة الثقافة والجبال والمتاحف.", "sulaymaniyah.jpg"],
  ["دهوك", "طبيعة جبلية وشلالات ومواقع أثرية.", "duhok.jpg"],
  ["كركوك", "مدينة تاريخية متعددة الثقافات.", "kirkuk.jpg"],
  ["الأنبار", "مساحات صحراوية ونهر الفرات ومواقع تاريخية.", "anbar.jpg"],
  ["صلاح الدين", "تاريخ سامراء وتكريت وآثارها.", "salahuddin.jpg"],
  ["ديالى", "بساتين وأنهار ومواقع تاريخية.", "diyala.jpg"],
  ["بابل", "موطن الحضارة البابلية وآثارها الشهيرة.", "babylon.jpg"],
  ["كربلاء", "مدينة ذات مكانة دينية وتاريخية.", "karbala.jpg"],
  ["النجف", "مدينة العلم والتراث والمعالم التاريخية.", "najaf.jpg"],
  ["القادسية", "أرض الديوانية والمواقع التراثية.", "qadisiyah.jpg"],
  ["المثنى", "البادية العراقية والمواقع التاريخية.", "muthanna.jpg"],
  ["ذي قار", "موطن مدينة أور وآثار سومر.", "dhiqar.jpg"],
  ["ميسان", "الأهوار والطبيعة المائية والتراث.", "maysan.jpg"],
  ["واسط", "مدينة الكوت وأرض زراعية على دجلة.", "wasit.jpg"],
  ["حلبجة", "مدينة تاريخية وطبيعة جبلية وتراث كردستاني.", "halabja.jpg"]
];

/* المعالم السياحية والأثرية */

const landmarks = [
  ["بابل الأثرية", "بابل", "آثار الحضارة البابلية القديمة.", "babylon.jpg"],
  ["زقورة أور", "ذي قار", "أحد أشهر المعالم السومرية القديمة.", "ur.jpg"],
  ["قلعة أربيل", "أربيل", "قلعة تاريخية في قلب مدينة أربيل.", "erbil-citadel.jpg"],
  ["المدرسة المستنصرية", "بغداد", "صرح تاريخي من العمارة الإسلامية.", "mustansiriya.jpg"],
  ["ملوية سامراء", "صلاح الدين", "مئذنة تاريخية مميزة في سامراء.", "samarra.jpg"],
  ["الأهوار العراقية", "ذي قار وميسان والبصرة", "بيئة طبيعية وثقافية فريدة.", "marshes.jpg"],
  ["مدينة الحضر", "نينوى", "مدينة أثرية تعكس حضارة قديمة.", "hatra.jpg"],
  ["الجامع النوري", "نينوى", "معلم تاريخي معروف في الموصل.", "nouri-mosque.jpg"],
  ["شط العرب", "البصرة", "ملتقى دجلة والفرات في جنوب العراق.", "shatt-al-arab.jpg"]
];

/* عناصر الصفحة */

const cityGrid = document.getElementById("cityGrid");
const landmarkGrid = document.getElementById("landmarkGrid");
const citySearch = document.getElementById("citySearch");
const landmarkSearch = document.getElementById("landmarkSearch");

/* إنشاء عنصر آمن */

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

/* توحيد الحروف العربية للبحث */

function normalizeArabic(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ـ/g, "");
}

/* إنشاء بطاقة محافظة أو معلم */

function createPlaceCard(item) {
  const [name, location, description, imageName] = item;

  const card = createElement("article", "place-card");

  const image = document.createElement("img");
  image.className = "place-image";
  image.src = "images/" + imageName;
  image.alt = name;
  image.loading = "lazy";

  image.addEventListener("error", () => {
    const placeholder = createElement(
      "div",
      "image-placeholder",
      "🇮🇶"
    );

    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", "الصورة غير متوفرة");

    image.replaceWith(placeholder);
  }, { once: true });

  const body = createElement("div", "place-body");

  const title = createElement("h3", "", name);
  const place = createElement("p", "", location);
  const details = createElement("p", "", description);

  const mapLink = document.createElement("a");

  mapLink.className = "place-link";
  mapLink.textContent = "عرض الموقع على الخريطة ←";

  mapLink.href =
    "https://www.openstreetmap.org/search?query=" +
    encodeURIComponent(name + " " + location + " Iraq");

  mapLink.target = "_blank";
  mapLink.rel = "noopener noreferrer";

  body.append(title, place, details, mapLink);
  card.append(image, body);

  return card;
}

/* عرض البطاقات */

function renderPlaces(container, items, emptyMessage) {
  if (!container) return;

  container.replaceChildren();

  if (items.length === 0) {
    container.append(
      createElement("p", "empty-message", emptyMessage)
    );
    return;
  }

  items.forEach(item => {
    container.append(createPlaceCard(item));
  });
}

/* عرض المحافظات */

function renderGovernorates(items) {
  renderPlaces(
    cityGrid,
    items,
    "لم نعثر على محافظة بهذا الاسم."
  );
}

/* عرض المعالم */

function renderLandmarks(items) {
  renderPlaces(
    landmarkGrid,
    items,
    "لم نعثر على معلم بهذا الاسم."
  );
}

/* البحث عن المحافظات */

if (citySearch) {
  citySearch.addEventListener("input", () => {
    const query = normalizeArabic(citySearch.value);

    const results = governorates.filter(item =>
      normalizeArabic(item.join(" ")).includes(query)
    );

    renderGovernorates(results);
  });
}

/* البحث عن المعالم */

if (landmarkSearch) {
  landmarkSearch.addEventListener("input", () => {
    const query = normalizeArabic(landmarkSearch.value);

    const results = landmarks.filter(item =>
      normalizeArabic(item.join(" ")).includes(query)
    );

    renderLandmarks(results);
  });
}

/* حاسبة ميزانية الرحلة */

const calculateButton =
  document.getElementById("calculateBudget");

const budgetResult =
  document.getElementById("budgetResult");

if (calculateButton && budgetResult) {
  calculateButton.addEventListener("click", () => {
    const daysInput = document.getElementById("tripDays");
    const costInput = document.getElementById("dailyCost");
    const travellersInput = document.getElementById("travellers");

    const days = Number(daysInput?.value);
    const dailyCost = Number(costInput?.value);
    const travellers = Number(travellersInput?.value);

    const valid =
      Number.isSafeInteger(days) &&
      Number.isSafeInteger(travellers) &&
      Number.isFinite(dailyCost) &&
      days >= 1 &&
      days <= 365 &&
      travellers >= 1 &&
      travellers <= 100 &&
      dailyCost >= 0 &&
      dailyCost <= 100000000;

    if (!valid) {
      budgetResult.textContent =
        "يرجى إدخال معلومات صحيحة ضمن الحدود المحددة.";
      return;
    }

    const total = days * dailyCost * travellers;

    budgetResult.textContent =
      "الميزانية التقديرية: " +
      total.toLocaleString("en-US") +
      " دينار عراقي";
  });
}

/* قائمة الهاتف */

const menuToggle =
  document.querySelector(".menu-toggle");

const mainNav =
  document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );
    });
  });
}

/* تشغيل الموقع */

renderGovernorates(governorates);
renderLandmarks(landmarks);

console.info("DAL: تم تشغيل دليل العراق بنجاح.");

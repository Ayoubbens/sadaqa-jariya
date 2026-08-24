/* =========================================================
   صدقة جارية
   JavaScript
   الإصدار 1.0
========================================================= */


/* =========================================================
   معلومات التطبيق
========================================================= */

const APP_NAME = "صدقة جارية";
const APP_VERSION = "1.0";


/* =========================================================
   الأدعية
========================================================= */

const duas = [

    "اللهم اغفر لهم وارحمهم وعافهم واعفُ عنهم.",
    "اللهم اجعل قبورهم نورًا وراحةً وسلامًا.",
    "اللهم اجعل قبورهم روضة من رياض الجنة.",
    "اللهم اجعلهم من أهل الفردوس الأعلى.",
    "اللهم ارفع درجاتهم في المهديين.",
    "اللهم آنس وحشتهم في قبورهم.",
    "اللهم نور قبورهم بنورك يا أرحم الراحمين.",
    "اللهم وسّع مدخلهم وأكرم نزلهم.",
    "اللهم اجعل قبورهم بردًا وسلامًا.",
    "اللهم اجعل قبورهم خير منازلهم.",

    "اللهم ارحمهم رحمة واسعة.",
    "اللهم تجاوز عن سيئاتهم.",
    "اللهم ضاعف لهم الحسنات.",
    "اللهم ثقل موازينهم بالحسنات.",
    "اللهم اجعل القرآن شفيعًا لهم.",
    "اللهم اجعل القرآن نورًا في قبورهم.",
    "اللهم اجعل القرآن أنيسًا لهم.",
    "اللهم اجعلهم من أهل القرآن.",
    "اللهم اجعلهم من أهل الجنة.",
    "اللهم حرّم أجسادهم على النار.",

    "اللهم اسقهم من حوض نبيك شربة هنيئة.",
    "اللهم أوردهم حوض الكوثر.",
    "اللهم ارزقهم شفاعة نبيك.",
    "اللهم اجمعهم بالنبي محمد ﷺ في الجنة.",
    "اللهم اجعلهم في أعلى جنانك.",
    "اللهم أسكنهم دارًا خيرًا من دارهم.",
    "اللهم أدخلهم الجنة بغير حساب.",
    "اللهم اجعلهم من الآمنين يوم القيامة.",
    "اللهم اجعل يوم القيامة يوم فرح لهم.",
    "اللهم اجعلهم من الفائزين برحمتك.",

    "اللهم اغفر لهم ما قدموا وما أخروا.",
    "اللهم اغفر لهم خطاياهم.",
    "اللهم اغفر لهم ذنوبهم كلها.",
    "اللهم ارحم ضعفهم.",
    "اللهم اجبرهم برحمتك.",
    "اللهم أكرمهم بكرمك.",
    "اللهم اجعل رحمتك تحيط بهم.",
    "اللهم اجعل عفوك نصيبهم.",
    "اللهم اجعل مغفرتك لهم دائمة.",
    "اللهم اجعلهم من عبادك المرحومين.",

    "اللهم اجعل قبورهم مطمئنة.",
    "اللهم اجعل قبورهم واسعة.",
    "اللهم اجعل قبورهم مضيئة.",
    "اللهم افتح لهم بابًا إلى الجنة.",
    "اللهم أفرغ عليهم رحمتك.",
    "اللهم املأ قبورهم رضًا وسكينة.",
    "اللهم اجعلهم في أمن وأمان.",
    "اللهم أكرمهم بلقائك.",
    "اللهم اجعلهم في رحمتك التي وسعت كل شيء.",
    "اللهم اجعلهم من أهل السلام.",

    "اللهم اجمعنا بهم في الجنة.",
    "اللهم لا تحرمنا أجرهم.",
    "اللهم لا تفتنا بعدهم.",
    "اللهم اربط على قلوبنا.",
    "اللهم ارزقنا الصبر على فراقهم.",
    "اللهم اجعل ذكراهم طيبة.",
    "اللهم اجعل محبتنا لهم سببًا للخير.",
    "اللهم اجعل دعاءنا لهم مقبولًا.",
    "اللهم اجعل أعمالنا لهم صدقة جارية.",
    "اللهم اجعل برنا بهم يصل إليهم.",

    "اللهم ارحم موتى المسلمين.",
    "اللهم اغفر لموتى المسلمين.",
    "اللهم ارفع درجات موتى المسلمين.",
    "اللهم اجعل موتى المسلمين في رحمتك.",
    "اللهم اجعل قبور موتى المسلمين نورًا.",
    "اللهم اجمع موتى المسلمين في جناتك.",
    "اللهم اجعل موتى المسلمين من أهل الفردوس.",
    "اللهم تجاوز عن موتى المسلمين.",
    "اللهم أسكن موتى المسلمين جنات النعيم.",
    "اللهم أكرم موتى المسلمين برحمتك.",

    "اللهم اجعلهم ممن رضيت عنهم.",
    "اللهم اجعلهم من أهل النعيم المقيم.",
    "اللهم اجعلهم ممن لا خوف عليهم ولا هم يحزنون.",
    "اللهم اجعلهم من الفائزين برضاك.",
    "اللهم اجعلهم من أهل الكرامة.",
    "اللهم اجعلهم من أهل رحمتك.",

    "اللهم اكتب لهم الأجر فيما قدموا من خير.",
    "اللهم تقبل صالح أعمالهم.",
    "اللهم اجعل حسناتهم مضاعفة.",
    "اللهم اجعل أعمالهم الصالحة نورًا لهم.",
    "اللهم اجعل كل خير فعلوه شاهدًا لهم.",
    "اللهم اجعل كل معروف قدموه في ميزانهم.",
    "اللهم اجعل صدقاتهم نورًا لهم.",
    "اللهم اجعل آثارهم الطيبة في ميزان حسناتهم.",
    "اللهم اجزهم عن إحسانهم إحسانًا.",
    "اللهم اجزهم خير الجزاء.",

    "اللهم اجعل لهم نصيبًا من كل دعاء صالح.",
    "اللهم اجعل لهم نصيبًا من كل صدقة.",
    "اللهم اجعل لهم أجر كل خير يُفعل عنهم.",
    "اللهم اجعل هذا العمل نورًا لهم.",
    "اللهم تقبل هذه الصدقة عنهم.",
    "اللهم اجعل ثواب هذا العمل في موازينهم.",
    "اللهم اجعل هذا التطبيق سببًا للخير.",
    "اللهم اجعل من يستخدم هذا التطبيق داعيًا للخير.",
    "اللهم اجعل كل دعاء هنا رحمة.",
    "اللهم اجعل هذا العمل خالصًا لوجهك الكريم.",

    "اللهم ارزقهم راحة لا تنتهي.",
    "اللهم ارزقهم نعيمًا لا يزول.",
    "اللهم ارزقهم مقامًا كريمًا.",
    "اللهم ارزقهم الأمن والطمأنينة.",
    "اللهم ارزقهم من فضلك العظيم.",
    "اللهم ارزقهم رحمتك ورضوانك.",
    "اللهم ارزقهم أعلى درجات الجنة.",
    "اللهم ارزقهم حسن الجوار في الجنة.",

    "اللهم اجعلهم ممن يدخلون الجنة بسلام.",
    "اللهم اجعلهم من أصحاب اليمين.",
    "اللهم اجعل حسابهم يسيرًا.",
    "اللهم ثبّتهم عند السؤال.",
    "اللهم ثبّتهم بالقول الثابت.",
    "اللهم اجعل مقامهم كريمًا.",
    "اللهم اجعل منزلهم في الجنة.",

    "اللهم اجعل قلوبنا مطمئنة عليهم.",
    "اللهم ارزقنا الصبر والاحتساب.",
    "اللهم اجمعنا بهم في مستقر رحمتك.",
    "اللهم اجعل ذكراهم بابًا للدعاء.",
    "اللهم ألهمنا الدعاء لهم دائمًا.",
    "اللهم وفقنا لبرهم بعد وفاتهم.",
    "اللهم اجعلنا سببًا في زيادة حسناتهم.",
    "اللهم اجعل محبتنا لهم طاعة لك.",
    "اللهم اجعل دعاءنا لهم لا ينقطع.",
    "اللهم اجعل فراقهم آخر أحزاننا.",

    "اللهم يا رحمن ارحمهم.",
    "اللهم يا غفور اغفر لهم.",
    "اللهم يا كريم أكرم نزلهم.",
    "اللهم يا لطيف الطف بهم.",
    "اللهم يا عفو اعفُ عنهم.",
    "اللهم يا واسع الرحمة وسّع رحمتك عليهم.",
    "اللهم يا أرحم الراحمين ارحمهم.",
    "اللهم يا حي يا قيوم ارحم موتانا.",
    "اللهم يا ذا الجلال والإكرام أكرمهم.",
    "اللهم يا رب العالمين اجعلهم من أهل الجنة.",

    "اللهم اجعلهم سعداء بلقائك.",
    "اللهم اجعلهم في رحاب رحمتك.",
    "اللهم اجعل السلام تحيتهم.",
    "اللهم اجعل الجنة دارهم.",
    "اللهم اجعل الفردوس مستقرهم.",
    "اللهم اجعل رضوانك غايتهم.",
    "اللهم أكرمهم برحمتك.",
    "اللهم اجعلهم من السعداء.",

    "اللهم اغفر لهم مغفرة تامة.",
    "اللهم امحُ عنهم الخطايا.",
    "اللهم بدّل سيئاتهم حسنات.",
    "اللهم اجعل رحمتك أوسع من ذنوبهم.",
    "اللهم اكتب لهم العفو والمغفرة.",
    "اللهم اجعلهم في عفوك.",
    "اللهم اجعلهم في غفرانك.",
    "اللهم اجعلهم في رحمتك.",
    "اللهم اجعلهم من المرحومين.",

    "اللهم اجعلهم من أهل التوحيد.",
    "اللهم اجعلهم في زمرة عبادك الصالحين.",
    "اللهم اجعلهم من أهل التقوى.",
    "اللهم اجعلهم من أهل الإيمان.",
    "اللهم اجعلهم من أهل الرحمة.",
    "اللهم اجعلهم من أهل العفو والمغفرة.",
    "اللهم اجعلهم من أهل الجنة برحمتك.",
    "اللهم اجعلهم من أهل الفردوس.",

    "اللهم تقبل دعاءنا لهم.",
    "اللهم لا ترد لنا دعاءً فيهم.",
    "اللهم بلغهم منا السلام.",
    "اللهم اجعل دعاءنا بردًا وسلامًا عليهم.",
    "اللهم اجعل كل من دعا لهم مأجورًا.",
    "اللهم اجعل هذا التطبيق بابًا من أبواب الخير.",
    "اللهم اجعل كل من ساهم في هذا العمل مأجورًا.",
    "اللهم اجعل ثواب الخير يصل إليهم.",
    "اللهم تقبل منا إنك أنت السميع العليم."

];


/* =========================================================
   مفاتيح التخزين
========================================================= */

const FAVORITES_KEY = "sadaqa_favorite_duas";
const CURRENT_DUA_KEY = "currentDua";
const TASBEEH_KEY = "tasbeehCount";
const DARK_MODE_KEY = "darkMode";


/* =========================================================
   المتغيرات
========================================================= */

let currentDua =
    Number(localStorage.getItem(CURRENT_DUA_KEY)) || 0;

let tasbeehCount =
    Number(localStorage.getItem(TASBEEH_KEY)) || 0;

let favoriteDuas =
    loadFavorites();

let surahs = [];

let currentSurah = null;

let toastTimer;


/* =========================================================
   التشغيل
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    async function () {

        updateDua();

        updateTasbeeh();

        updateDuaCount();

        loadDarkMode();

        setDailyDua();

        scheduleMidnightRefresh();

        updateFavoritesUI();

        renderFavorites();

        await loadQuran();

        updateAppVersion();

    }
);


/* =========================================================
   رقم الإصدار
========================================================= */

function updateAppVersion() {

    const elements =
        document.querySelectorAll(
            "[data-app-version]"
        );

    elements.forEach(
        function (element) {

            element.textContent =
                APP_VERSION;

        }
    );

}


/* =========================================================
   التنقل
========================================================= */

function openPage(
    pageId,
    clickedButton = null
) {

    const pages =
        document.querySelectorAll(".page");

    pages.forEach(
        function (page) {

            page.classList.remove("active");

        }
    );

    const selected =
        document.getElementById(pageId);

    if (!selected) {
        return;
    }

    selected.classList.add("active");


    const navButtons =
        document.querySelectorAll(".nav-button");

    navButtons.forEach(
        function (button) {

            button.classList.remove("active");

        }
    );


    if (clickedButton) {

        clickedButton.classList.add("active");

    } else {

        navButtons.forEach(
            function (button) {

                if (
                    button.dataset.page === pageId
                ) {

                    button.classList.add("active");

                }

            }
        );

    }


    if (pageId === "favorites") {

        renderFavorites();

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   فتح المفضلة
========================================================= */

function openFavorites(clickedButton = null) {

    openPage(
        "favorites",
        clickedButton
    );

    renderFavorites();

}


/* =========================================================
   الأدعية
========================================================= */

function updateDua() {

    const text =
        document.getElementById("duaText");

    const number =
        document.getElementById("duaNumber");

    const total =
        document.getElementById("duaTotal");

    if (!text || !number) {
        return;
    }


    if (duas.length === 0) {
        return;
    }


    if (currentDua >= duas.length) {
        currentDua = 0;
    }

    if (currentDua < 0) {
        currentDua = duas.length - 1;
    }


    text.style.opacity = "0";


    setTimeout(
        function () {

            text.textContent =
                duas[currentDua];

            number.textContent =
                currentDua + 1;


            if (total) {

                total.textContent =
                    duas.length;

            }


            text.style.opacity = "1";

            updateFavoriteButton();

        },
        120
    );


    localStorage.setItem(
        CURRENT_DUA_KEY,
        currentDua
    );

}


/* =========================================================
   التالي
========================================================= */

function nextDua() {

    currentDua++;

    if (currentDua >= duas.length) {
        currentDua = 0;
    }

    updateDua();

}


/* =========================================================
   السابق
========================================================= */

function previousDua() {

    currentDua--;

    if (currentDua < 0) {
        currentDua = duas.length - 1;
    }

    updateDua();

}


/* =========================================================
   عشوائي
========================================================= */

function randomDua() {

    let random;

    do {

        random =
            Math.floor(
                Math.random() * duas.length
            );

    } while (
        random === currentDua &&
        duas.length > 1
    );


    currentDua =
        random;

    updateDua();

    showToast(
        "تم اختيار دعاء عشوائي"
    );

}


/* =========================================================
   عدد الأدعية
========================================================= */

function updateDuaCount() {

    const count =
        document.getElementById("duaCount");

    if (count) {

        count.textContent =
            duas.length;

    }

}


/* =========================================================
   دعاء اليوم
========================================================= */

function getTodayKey() {

    const now =
        new Date();

    return (
        now.getFullYear() +
        "-" +
        String(
            now.getMonth() + 1
        ).padStart(2, "0") +
        "-" +
        String(
            now.getDate()
        ).padStart(2, "0")
    );

}


function getDailyDuaIndex() {

    const today =
        getTodayKey();

    let hash = 0;

    for (
        let i = 0;
        i < today.length;
        i++
    ) {

        hash =
            (
                hash * 31 +
                today.charCodeAt(i)
            ) >>> 0;

    }

    return hash % duas.length;

}


function setDailyDua() {

    const element =
        document.getElementById("dailyDua");

    if (!element || duas.length === 0) {
        return;
    }

    const index =
        getDailyDuaIndex();

    element.textContent =
        duas[index];

}


function scheduleMidnightRefresh() {

    const now =
        new Date();

    const next =
        new Date(now);

    next.setDate(
        now.getDate() + 1
    );

    next.setHours(
        0,
        0,
        0,
        0
    );

    const delay =
        next.getTime() -
        now.getTime();


    setTimeout(
        function () {

            setDailyDua();

            scheduleMidnightRefresh();

        },
        delay + 1000
    );

}


/* =========================================================
   النسخ
========================================================= */

async function copyDua() {

    if (!duas[currentDua]) {
        return;
    }

    await copyText(
        duas[currentDua]
    );

    showToast(
        "تم نسخ الدعاء"
    );

}


async function copyDailyDua() {

    const element =
        document.getElementById("dailyDua");

    if (!element) {
        return;
    }

    await copyText(
        element.textContent
    );

    showToast(
        "تم نسخ الدعاء"
    );

}


async function copyText(text) {

    try {

        if (
            navigator.clipboard &&
            window.isSecureContext
        ) {

            await navigator.clipboard.writeText(
                text
            );

            return;

        }

    } catch (error) {

        console.warn(
            "Clipboard API failed:",
            error
        );

    }


    const textarea =
        document.createElement("textarea");

    textarea.value =
        text;

    textarea.style.position =
        "fixed";

    textarea.style.opacity =
        "0";

    document.body.appendChild(
        textarea
    );

    textarea.focus();

    textarea.select();

    try {

        document.execCommand("copy");

    } catch (error) {

        console.warn(
            "تعذر نسخ النص:",
            error
        );

    }

    textarea.remove();

}


/* =========================================================
   المشاركة
========================================================= */

async function shareDua() {

    if (!duas[currentDua]) {
        return;
    }

    await shareText(
        APP_NAME,
        duas[currentDua]
    );

}


async function shareDailyDua() {

    const element =
        document.getElementById("dailyDua");

    if (!element) {
        return;
    }

    await shareText(
        APP_NAME,
        element.textContent
    );

}


async function shareText(
    title,
    text
) {

    const message =
        title +
        "\n\n" +
        text +
        "\n\n" +
        "اللهم ارحم موتانا وموتى المسلمين.";


    if (navigator.share) {

        try {

            await navigator.share({
                title: title,
                text: message
            });

        } catch (error) {

            console.log(
                "تم إلغاء المشاركة"
            );

        }

    } else {

        await copyText(
            message
        );

        showToast(
            "تم نسخ النص للمشاركة"
        );

    }

}


/* =========================================================
   ⭐ المفضلة
========================================================= */

function loadFavorites() {

    try {

        const saved =
            localStorage.getItem(
                FAVORITES_KEY
            );

        if (!saved) {
            return [];
        }


        const parsed =
            JSON.parse(saved);


        if (!Array.isArray(parsed)) {
            return [];
        }


        return [
            ...new Set(
                parsed.filter(
                    function (index) {

                        return (
                            Number.isInteger(index) &&
                            index >= 0 &&
                            index < duas.length
                        );

                    }
                )
            )
        ];

    } catch (error) {

        console.warn(
            "تعذر تحميل المفضلة:",
            error
        );

        return [];

    }

}


/* =========================================================
   حفظ المفضلة
========================================================= */

function saveFavorites() {

    try {

        localStorage.setItem(
            FAVORITES_KEY,
            JSON.stringify(favoriteDuas)
        );

    } catch (error) {

        console.warn(
            "تعذر حفظ المفضلة:",
            error
        );

    }

}


/* =========================================================
   هل الدعاء مفضل؟
========================================================= */

function isFavorite(index) {

    return favoriteDuas.includes(
        index
    );

}


/* =========================================================
   إضافة / إزالة
========================================================= */

function toggleFavorite() {

    const index =
        currentDua;


    if (isFavorite(index)) {

        removeFavorite(
            index
        );

    } else {

        addFavorite(
            index
        );

    }

}


/* =========================================================
   إضافة
========================================================= */

function addFavorite(index) {

    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= duas.length
    ) {
        return;
    }


    if (isFavorite(index)) {
        return;
    }


    favoriteDuas.push(
        index
    );


    saveFavorites();

    updateFavoriteButton();

    updateFavoritesUI();

    showToast(
        "⭐ تمت إضافة الدعاء إلى المفضلة"
    );

}


/* =========================================================
   إزالة
========================================================= */

function removeFavorite(index) {

    const position =
        favoriteDuas.indexOf(index);


    if (position === -1) {
        return;
    }


    favoriteDuas.splice(
        position,
        1
    );


    saveFavorites();

    updateFavoriteButton();

    updateFavoritesUI();

    renderFavorites();


    showToast(
        "تمت إزالة الدعاء من المفضلة"
    );

}


/* =========================================================
   زر المفضلة
========================================================= */

function updateFavoriteButton() {

    const button =
        document.getElementById(
            "favoriteButton"
        );


    if (!button) {
        return;
    }


    if (isFavorite(currentDua)) {

        button.innerHTML =
            "⭐ إزالة من المفضلة";

        button.classList.add(
            "is-favorite"
        );

        button.setAttribute(
            "aria-label",
            "إزالة الدعاء من المفضلة"
        );

    } else {

        button.innerHTML =
            "☆ إضافة إلى المفضلة";

        button.classList.remove(
            "is-favorite"
        );

        button.setAttribute(
            "aria-label",
            "إضافة الدعاء إلى المفضلة"
        );

    }

}


/* =========================================================
   تحديث واجهة المفضلة
========================================================= */

function updateFavoritesUI() {

    updateFavoriteButton();


    const count =
        document.getElementById(
            "favoritesCount"
        );


    const pageCount =
        document.getElementById(
            "favoritesPageCount"
        );


    if (count) {

        count.textContent =
            favoriteDuas.length;

    }


    if (pageCount) {

        pageCount.textContent =
            favoriteDuas.length;

    }

}


/* =========================================================
   عرض المفضلة
========================================================= */

function renderFavorites() {

    const container =
        document.getElementById(
            "favoritesList"
        );


    const empty =
        document.getElementById(
            "favoritesEmpty"
        );


    if (!container) {
        return;
    }


    updateFavoritesUI();


    if (
        favoriteDuas.length === 0
    ) {

        container.innerHTML = "";


        if (empty) {

            empty.style.display =
                "block";

        }

        return;

    }


    if (empty) {

        empty.style.display =
            "none";

    }


    container.innerHTML =
        favoriteDuas.map(
            function (index) {

                const dua =
                    duas[index];


                return `
                    <div
                        class="favorite-card"
                        data-favorite-index="${index}"
                    >

                        <div class="favorite-card-top">

                            <span class="favorite-star">
                                ⭐
                            </span>

                            <span class="favorite-number">
                                الدعاء ${index + 1}
                            </span>

                        </div>


                        <p class="favorite-card-text">
                            ${escapeHtml(dua)}
                        </p>


                        <div class="favorite-card-actions">

                            <button
                                onclick="openFavoriteDua(${index})"
                            >
                                🤲 فتح
                            </button>


                            <button
                                onclick="copyFavoriteDua(${index})"
                            >
                                📋 نسخ
                            </button>


                            <button
                                onclick="shareFavoriteDua(${index})"
                            >
                                📤 مشاركة
                            </button>


                            <button
                                class="remove-favorite-button"
                                onclick="removeFavorite(${index})"
                            >
                                🗑️ إزالة
                            </button>

                        </div>

                    </div>
                `;

            }
        ).join("");

}


/* =========================================================
   فتح دعاء من المفضلة
========================================================= */

function openFavoriteDua(index) {

    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= duas.length
    ) {
        return;
    }


    currentDua =
        index;


    localStorage.setItem(
        CURRENT_DUA_KEY,
        currentDua
    );


    openPage(
        "duas"
    );


    updateDua();


    showToast(
        "تم فتح الدعاء"
    );

}


/* =========================================================
   نسخ من المفضلة
========================================================= */

async function copyFavoriteDua(index) {

    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= duas.length
    ) {
        return;
    }


    await copyText(
        duas[index]
    );


    showToast(
        "تم نسخ الدعاء"
    );

}


/* =========================================================
   مشاركة من المفضلة
========================================================= */

async function shareFavoriteDua(index) {

    if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= duas.length
    ) {
        return;
    }


    await shareText(
        APP_NAME,
        duas[index]
    );

}


/* =========================================================
   حذف جميع المفضلة
========================================================= */

function clearFavorites() {

    if (
        favoriteDuas.length === 0
    ) {

        showToast(
            "المفضلة فارغة"
        );

        return;

    }


    const confirmed =
        confirm(
            "هل تريد حذف جميع الأدعية من المفضلة؟"
        );


    if (!confirmed) {
        return;
    }


    favoriteDuas = [];


    saveFavorites();

    updateFavoritesUI();

    renderFavorites();

    updateFavoriteButton();


    showToast(
        "تم حذف جميع المفضلة"
    );

}


/* =========================================================
   التسبيح
========================================================= */

function tasbeeh() {

    tasbeehCount++;

    saveTasbeeh();

    updateTasbeeh();

}


function addDhikr(dhikr) {

    tasbeehCount++;

    saveTasbeeh();

    updateTasbeeh();

    showToast(
        dhikr
    );

}


function updateTasbeeh() {

    const number =
        document.getElementById(
            "tasbeehNumber"
        );


    const home =
        document.getElementById(
            "tasbeehHome"
        );


    if (number) {

        number.textContent =
            tasbeehCount;

    }


    if (home) {

        home.textContent =
            tasbeehCount;

    }

}


function saveTasbeeh() {

    localStorage.setItem(
        TASBEEH_KEY,
        tasbeehCount
    );

}


function resetTasbeeh() {

    tasbeehCount =
        0;

    saveTasbeeh();

    updateTasbeeh();

    showToast(
        "تم إعادة العداد"
    );

}


/* =========================================================
   الوضع الليلي
========================================================= */

function toggleDarkMode() {

    const toggle =
        document.getElementById(
            "darkToggle"
        );


    if (!toggle) {
        return;
    }


    const enabled =
        toggle.checked;


    document.body.classList.toggle(
        "dark",
        enabled
    );


    localStorage.setItem(
        DARK_MODE_KEY,
        enabled
    );

}


function loadDarkMode() {

    const saved =
        localStorage.getItem(
            DARK_MODE_KEY
        );


    const enabled =
        saved === "true";


    document.body.classList.toggle(
        "dark",
        enabled
    );


    const toggle =
        document.getElementById(
            "darkToggle"
        );


    if (toggle) {

        toggle.checked =
            enabled;

    }

}


/* =========================================================
   الدعاء المحفوظ
========================================================= */

function openSavedDua() {

    openPage(
        "duas"
    );

    updateDua();

    showToast(
        "تم فتح آخر دعاء"
    );

}


/* =========================================================
   إعادة البيانات
========================================================= */

function resetAll() {

    const confirmed =
        confirm(
            "هل تريد إعادة عداد التسبيح والدعاء إلى البداية؟"
        );


    if (!confirmed) {
        return;
    }


    tasbeehCount =
        0;

    currentDua =
        0;


    localStorage.removeItem(
        TASBEEH_KEY
    );


    localStorage.removeItem(
        CURRENT_DUA_KEY
    );


    updateTasbeeh();

    updateDua();


    showToast(
        "تمت إعادة البيانات"
    );

}


/* =========================================================
   القرآن الكريم
========================================================= */

const QURAN_CACHE_PREFIX =
    "sadaqa_quran_surah_";


/* =========================================================
   تحميل قائمة السور
========================================================= */

async function loadQuran() {

    const list =
        document.getElementById(
            "surahList"
        );


    if (!list) {
        return;
    }


    list.innerHTML =
        `
        <div class="quran-loading">
            جاري تحميل سور القرآن...
        </div>
        `;


    try {

        const response =
            await fetch(
                "quran.json",
                {
                    cache: "no-cache"
                }
            );


        if (!response.ok) {

            throw new Error(
                "تعذر تحميل quran.json"
            );

        }


        const data =
            await response.json();


        if (!Array.isArray(data)) {

            throw new Error(
                "ملف quran.json غير صالح"
            );

        }


        surahs =
            data;


        renderSurahs(
            surahs
        );

    } catch (error) {

        console.error(
            error
        );


        list.innerHTML =
            `
            <div class="quran-error">

                تعذر تحميل قائمة السور.

                <br>

                تأكد أن ملف
                <strong>quran.json</strong>
                موجود بجانب
                <strong>index.html</strong>.

            </div>
            `;

    }

}


/* =========================================================
   عرض السور
========================================================= */

function renderSurahs(list) {

    const container =
        document.getElementById(
            "surahList"
        );


    if (!container) {
        return;
    }


    if (!list.length) {

        container.innerHTML =
            `
            <div class="quran-error">
                لم يتم العثور على سورة.
            </div>
            `;

        return;

    }


    container.innerHTML =
        list.map(
            function (surah) {

                return `
                    <button
                        class="surah-card"
                        onclick="openSurah(${surah.id})"
                    >

                        <div class="surah-top">

                            <span class="surah-number">
                                ${surah.id}
                            </span>

                            <span class="surah-name">
                                ${escapeHtml(surah.name)}
                            </span>

                        </div>

                        <div class="surah-meta">

                            ${escapeHtml(surah.type)}
                            •
                            ${surah.ayahs}
                            آية

                        </div>

                    </button>
                `;

            }
        ).join("");

}


/* =========================================================
   البحث
========================================================= */

function searchSurahs() {

    const input =
        document.getElementById(
            "quranSearch"
        );


    if (!input) {
        return;
    }


    const query =
        input.value
            .trim()
            .toLowerCase();


    const filtered =
        surahs.filter(
            function (surah) {

                return (
                    surah.name
                        .toLowerCase()
                        .includes(query)
                    ||
                    String(surah.id)
                        .includes(query)
                );

            }
        );


    renderSurahs(
        filtered
    );

}


/* =========================================================
   فتح السورة
========================================================= */

async function openSurah(surahId) {

    const surah =
        surahs.find(
            function (item) {

                return item.id === surahId;

            }
        );


    if (!surah) {
        return;
    }


    currentSurah =
        surah;


    const list =
        document.getElementById(
            "surahList"
        );


    const search =
        document.querySelector(
            ".quran-search"
        );


    const reader =
        document.getElementById(
            "surahReader"
        );


    if (list) {

        list.style.display =
            "none";

    }


    if (search) {

        search.style.display =
            "none";

    }


    if (reader) {

        reader.style.display =
            "block";

    }


    const title =
        document.getElementById(
            "surahTitle"
        );


    const info =
        document.getElementById(
            "surahInfo"
        );


    const container =
        document.getElementById(
            "ayahContainer"
        );


    if (
        !title ||
        !info ||
        !container
    ) {
        return;
    }


    title.textContent =
        "سورة " +
        surah.name;


    info.textContent =
        surah.type +
        " • " +
        surah.ayahs +
        " آية";


    container.innerHTML =
        `
        <div class="quran-loading">
            جاري تحميل آيات السورة...
        </div>
        `;


    const cached =
        getCachedSurah(
            surah.id
        );


    if (cached) {

        renderAyahs(
            cached
        );

        showToast(
            "تم فتح السورة المحفوظة"
        );

        return;

    }


    try {

        const response =
            await fetch(
                "https://api.alquran.cloud/v1/surah/" +
                surah.id +
                "/quran-uthmani"
            );


        if (!response.ok) {

            throw new Error(
                "تعذر تحميل السورة"
            );

        }


        const data =
            await response.json();


        if (
            !data.data ||
            !Array.isArray(
                data.data.ayahs
            )
        ) {

            throw new Error(
                "بيانات غير صالحة"
            );

        }


        const ayahs =
            data.data.ayahs;


        saveCachedSurah(
            surah.id,
            ayahs
        );


        renderAyahs(
            ayahs
        );


        showToast(
            "تم تحميل السورة وحفظها"
        );

    } catch (error) {

        console.error(
            error
        );


        container.innerHTML =
            `
            <div class="quran-error">

                تعذر تحميل آيات هذه السورة.

                <br><br>

                إذا كنت متصلًا بالإنترنت،
                حاول مرة أخرى.

                <br><br>

                إذا سبق أن فتحت هذه السورة
                على هذا الجهاز،
                فسيتم فتح النسخة المحفوظة
                تلقائيًا.

            </div>
            `;

    }

}


/* =========================================================
   حفظ السورة
========================================================= */

function saveCachedSurah(
    surahId,
    ayahs
) {

    try {

        localStorage.setItem(
            QURAN_CACHE_PREFIX + surahId,
            JSON.stringify(ayahs)
        );

    } catch (error) {

        console.warn(
            "تعذر حفظ السورة محليًا:",
            error
        );

    }

}


/* =========================================================
   قراءة السورة المحفوظة
========================================================= */

function getCachedSurah(
    surahId
) {

    try {

        const cached =
            localStorage.getItem(
                QURAN_CACHE_PREFIX + surahId
            );


        if (!cached) {
            return null;
        }


        const ayahs =
            JSON.parse(
                cached
            );


        if (!Array.isArray(ayahs)) {
            return null;
        }


        return ayahs;

    } catch (error) {

        console.warn(
            "تعذر قراءة السورة المحفوظة:",
            error
        );

        return null;

    }

}


/* =========================================================
   عرض الآيات
========================================================= */

function renderAyahs(ayahs) {

    const container =
        document.getElementById(
            "ayahContainer"
        );


    if (!container) {
        return;
    }


    if (!ayahs.length) {

        container.innerHTML =
            `
            <div class="quran-error">
                لا توجد آيات لعرضها.
            </div>
            `;

        return;

    }


    const bismillah =
        "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";


    const shouldShowBismillah =
        currentSurah &&
        currentSurah.id !== 9;


    let html = "";


    if (shouldShowBismillah) {

        html +=
            `
            <div class="bismillah-quran">
                ${bismillah}
            </div>
            `;

    }


    html +=
        ayahs.map(
            function (ayah, index) {

                let text =
                    ayah.text;


                if (
                    index === 0 &&
                    shouldShowBismillah
                ) {

                    if (
                        text.startsWith(
                            bismillah
                        )
                    ) {

                        text =
                            text
                                .substring(
                                    bismillah.length
                                )
                                .trim();

                    }

                }


                return `
                    <div class="ayah-card">

                        <p class="ayah-text">

                            ${escapeHtml(text)}

                            <span class="ayah-number">
                                ${ayah.numberInSurah}
                            </span>

                        </p>

                    </div>
                `;

            }
        ).join("");


    container.innerHTML =
        html;

}


/* =========================================================
   تنظيف HTML
========================================================= */

function escapeHtml(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(text);


    return div.innerHTML;

}


/* =========================================================
   إغلاق السورة
========================================================= */

function closeSurah() {

    const list =
        document.getElementById(
            "surahList"
        );


    const search =
        document.querySelector(
            ".quran-search"
        );


    const reader =
        document.getElementById(
            "surahReader"
        );


    if (list) {

        list.style.display =
            "grid";

    }


    if (search) {

        search.style.display =
            "block";

    }


    if (reader) {

        reader.style.display =
            "none";

    }


    currentSurah =
        null;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   Toast
========================================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    if (!toast) {
        return;
    }


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            2200
        );

}
/* =========================================================
   أذكار الصباح والمساء
========================================================= */

const morningAdhkar = [

    {
        text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۝ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۝ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        count: 1
    },

    {
        text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        count: 3
    },

    {
        text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        count: 3
    },

    {
        text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
        count: 3
    },

    {
        text: "أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 1
    },

    {
        text: "اللهم بك أصبحنا وبك أمسينا، وبك نحيا وبك نموت وإليك النشور.",
        count: 1
    },

    {
        text: "اللهم إني أصبحت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك وأن محمدًا عبدك ورسولك.",
        count: 4
    },

    {
        text: "اللهم ما أصبح بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.",
        count: 1
    },

    {
        text: "رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا.",
        count: 3
    },

    {
        text: "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.",
        count: 7
    },

    {
        text: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة.",
        count: 1
    },

    {
        text: "اللهم إني أسألك علمًا نافعًا ورزقًا طيبًا وعملًا متقبلًا.",
        count: 1
    },

    {
        text: "سبحان الله وبحمده.",
        count: 100
    },

    {
        text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 100
    },

    {
        text: "أستغفر الله وأتوب إليه.",
        count: 100
    }

];


const eveningAdhkar = [

    {
        text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۝ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۝ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        count: 1
    },

    {
        text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        count: 3
    },

    {
        text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        count: 3
    },

    {
        text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
        count: 3
    },

    {
        text: "أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 1
    },

    {
        text: "اللهم بك أمسينا وبك أصبحنا، وبك نحيا وبك نموت وإليك المصير.",
        count: 1
    },

    {
        text: "اللهم إني أمسيت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك وأن محمدًا عبدك ورسولك.",
        count: 4
    },

    {
        text: "اللهم ما أمسى بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر.",
        count: 1
    },

    {
        text: "رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا.",
        count: 3
    },

    {
        text: "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.",
        count: 7
    },

    {
        text: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة.",
        count: 1
    },

    {
        text: "أعوذ بكلمات الله التامات من شر ما خلق.",
        count: 3
    },

    {
        text: "سبحان الله وبحمده.",
        count: 100
    },

    {
        text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        count: 100
    },

    {
        text: "أستغفر الله وأتوب إليه.",
        count: 100
    }

];


/* =========================================================
   عدادات أذكار الصباح والمساء
========================================================= */

const MORNING_ADHKAR_KEY = "morningAdhkarProgress";
const EVENING_ADHKAR_KEY = "eveningAdhkarProgress";


let morningProgress =
    JSON.parse(
        localStorage.getItem(MORNING_ADHKAR_KEY) || "{}"
    );


let eveningProgress =
    JSON.parse(
        localStorage.getItem(EVENING_ADHKAR_KEY) || "{}"
    );


/* =========================================================
   عرض الأذكار
========================================================= */

function renderAdhkar() {

    renderAdhkarList(
        "morningAdhkar",
        morningAdhkar,
        morningProgress,
        "morning"
    );

    renderAdhkarList(
        "eveningAdhkar",
        eveningAdhkar,
        eveningProgress,
        "evening"
    );

}


/* =========================================================
   إنشاء قائمة الأذكار
========================================================= */

function renderAdhkarList(
    containerId,
    list,
    progress,
    period
) {

    const container =
        document.getElementById(containerId);

    if (!container) {
        return;
    }


    container.innerHTML =
        list.map(
            function (dhikr, index) {

                const current =
                    Number(progress[index]) || 0;

                const completed =
                    current >= dhikr.count;


                return `
                    <article
                        class="adhkar-item ${completed ? "completed" : ""}"
                    >

                        <div class="adhkar-item-top">

                            <span class="adhkar-number">
                                ${index + 1}
                            </span>

                            <span class="adhkar-count">
                                ${current} / ${dhikr.count}
                            </span>

                        </div>


                        <p class="adhkar-text">
                            ${escapeHtml(dhikr.text)}
                        </p>


                        <div class="adhkar-progress">

                            <div
                                class="adhkar-progress-bar"
                                style="width:${Math.min(
                                    100,
                                    (current / dhikr.count) * 100
                                )}%"
                            ></div>

                        </div>


                        <button
                            class="adhkar-button"
                            onclick="countAdhkar('${period}', ${index})"
                            ${completed ? "disabled" : ""}
                        >

                            ${
                                completed
                                    ? "✓ تم إكمال الذكر"
                                    : "📿 اضغط للذكر"
                            }

                        </button>

                    </article>
                `;

            }
        ).join("");

}


/* =========================================================
   عداد الذكر
========================================================= */

function countAdhkar(
    period,
    index
) {

    const list =
        period === "morning"
            ? morningAdhkar
            : eveningAdhkar;


    const progress =
        period === "morning"
            ? morningProgress
            : eveningProgress;


    if (!list[index]) {
        return;
    }


    const target =
        list[index].count;


    const current =
        Number(progress[index]) || 0;


    if (current >= target) {
        return;
    }


    progress[index] =
        current + 1;


    if (period === "morning") {

        localStorage.setItem(
            MORNING_ADHKAR_KEY,
            JSON.stringify(morningProgress)
        );

    } else {

        localStorage.setItem(
            EVENING_ADHKAR_KEY,
            JSON.stringify(eveningProgress)
        );

    }


    renderAdhkar();


    if (progress[index] >= target) {

        showToast(
            "✓ تم إكمال الذكر"
        );

    }

}


/* =========================================================
   إعادة أذكار الصباح والمساء
========================================================= */

function resetAdhkarProgress() {

    morningProgress = {};
    eveningProgress = {};


    localStorage.removeItem(
        MORNING_ADHKAR_KEY
    );

    localStorage.removeItem(
        EVENING_ADHKAR_KEY
    );


    renderAdhkar();


    showToast(
        "تم إعادة عدادات الأذكار"
    );

}


/* =========================================================
   تشغيل التطبيق
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderAdhkar();

    }
);
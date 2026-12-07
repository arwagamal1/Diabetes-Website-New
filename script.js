// =====================================
// Diabetes Awareness Website
// Interactive JavaScript
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. Smooth Scrolling
    // =====================================

    document.querySelectorAll('nav a, .btn').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });


    // =====================================
    // 2. Dark Mode
    // =====================================

    const darkButton = document.createElement("button");

    darkButton.textContent = "🌙 الوضع الليلي";
    darkButton.className = "dark-button";

    document.querySelector("header").appendChild(darkButton);

    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkButton.textContent = "☀️ الوضع النهاري";
        } else {
            darkButton.textContent = "🌙 الوضع الليلي";
        }

    });


    // =====================================
    // 3. Search Website
    // =====================================

    const searchBox = document.createElement("div");

    searchBox.className = "search-box";

    searchBox.innerHTML = `
        <input type="text"
        id="searchInput"
        placeholder="🔍 ابحث عن معلومة عن مرض السكري">

        <button id="searchButton">بحث</button>

        <button id="clearSearch">مسح</button>

        <p id="searchMessage"></p>
    `;

    document.querySelector("#about").prepend(searchBox);

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const clearSearch = document.getElementById("clearSearch");
    const searchMessage = document.getElementById("searchMessage");

    function searchWebsite() {

        const searchText = searchInput.value.trim().toLowerCase();

        const searchableItems = document.querySelectorAll(
            ".card, .faq-card, .tips-box"
        );

        let foundItems = 0;

        searchableItems.forEach(function (item) {

            const itemText = item.textContent.toLowerCase();

            if (searchText === "" || itemText.includes(searchText)) {

                item.style.display = "";

                if (searchText !== "") {
                    foundItems++;
                }

            } else {

                item.style.display = "none";

            }

        });

        if (searchText === "") {
            searchMessage.textContent = "";
        } else if (foundItems > 0) {
            searchMessage.textContent = "تم العثور على " + foundItems + " نتيجة";
        } else {
            searchMessage.textContent = "لا توجد نتائج مطابقة";
        }

    }

    searchButton.addEventListener("click", searchWebsite);

    searchInput.addEventListener("input", searchWebsite);

    clearSearch.addEventListener("click", function () {

        searchInput.value = "";

        document.querySelectorAll(".card, .faq-card, .tips-box").forEach(function (item) {
            item.style.display = "";
        });

        searchMessage.textContent = "";

    });


    // =====================================
    // 4. Interactive Diabetes Quiz
    // =====================================

    const quizSection = document.createElement("section");

    quizSection.className = "section light";

    quizSection.id = "diabetesQuiz";

    quizSection.innerHTML = `
        <h2>🧠 اختبر معلوماتك عن السكري</h2>

        <div class="faq-card">

            <h3 id="quizQuestion">
                السؤال الأول: ما هو انخفاض السكر؟
            </h3>

            <div id="quizOptions"></div>

            <p id="quizResult" aria-live="polite"></p>

            <button id="nextQuestion" disabled>
                السؤال التالي
            </button>

            <p id="quizScore"></p>

        </div>
    `;

    document.body.insertBefore(
        quizSection,
        document.querySelector("footer")
    );

    const questions = [

        {
            question: "ما هو انخفاض السكر غالبًا؟",
            options: [
                "أقل من 70 mg/dL",
                "أكثر من 200 mg/dL",
                "أي قراءة للسكر"
            ],
            answer: 0,
            explanation: "أقل من 70 mg/dL يُعد انخفاضًا في السكر ويحتاج إلى التعامل معه."
        },

        {
            question: "ماذا نفعل إذا كان مريض السكر فاقدًا للوعي؟",
            options: [
                "نعطيه عصيرًا",
                "نعطيه طعامًا",
                "نتصل بالإسعاف ولا نعطيه شيئًا بالفم"
            ],
            answer: 2,
            explanation: "فاقد الوعي لا يستطيع البلع بأمان، وقد يختنق بالطعام أو الشراب."
        },

        {
            question: "ما وظيفة الإنسولين؟",
            options: [
                "يساعد الجسم على استخدام الجلوكوز",
                "يزيد السكر دائمًا",
                "ليس له علاقة بالسكر"
            ],
            answer: 0,
            explanation: "الإنسولين يساعد الجلوكوز على الانتقال إلى خلايا الجسم."
        },

        {
            question: "هل يمكن إيقاف الإنسولين من تلقاء النفس؟",
            options: [
                "نعم",
                "لا، يجب اتباع خطة الطبيب",
                "يمكن إيقافه وقت ارتفاع السكر"
            ],
            answer: 1,
            explanation: "تغيير أو إيقاف الإنسولين دون توجيه طبي قد يكون خطيرًا."
        },

        {
            question: "أي عرض قد يشير إلى ارتفاع السكر؟",
            options: [
                "العطش الشديد وكثرة التبول",
                "تحسن الرؤية دائمًا",
                "عدم الشعور بالعطش"
            ],
            answer: 0,
            explanation: "العطش الشديد وكثرة التبول من الأعراض الشائعة لارتفاع السكر."
        }

    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const quizQuestion = document.getElementById("quizQuestion");
    const quizOptions = document.getElementById("quizOptions");
    const quizResult = document.getElementById("quizResult");
    const nextQuestion = document.getElementById("nextQuestion");
    const quizScore = document.getElementById("quizScore");

    function showQuestion() {

        answered = false;

        const question = questions[currentQuestion];

        quizQuestion.textContent =
            "السؤال " + (currentQuestion + 1) + ": " + question.question;

        quizOptions.innerHTML = "";

        quizResult.textContent = "";

        nextQuestion.disabled = true;

        question.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.textContent = option;

            button.className = "quiz-option";

            button.addEventListener("click", function () {

                if (answered) return;

                answered = true;

                if (index === question.answer) {

                    score++;

                    quizResult.textContent =
                        "✅ إجابة صحيحة! " + question.explanation;

                    quizResult.style.color = "green";

                } else {

                    quizResult.textContent =
                        "❌ الإجابة غير صحيحة. " + question.explanation;

                    quizResult.style.color = "red";

                }

                nextQuestion.disabled = false;

                quizScore.textContent =
                    "درجتك الحالية: " + score + " / " + questions.length;

            });

            quizOptions.appendChild(button);

        });

    }

    nextQuestion.addEventListener("click", function () {

        if (!answered) return;

        currentQuestion++;

        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            quizQuestion.textContent = "🎉 انتهى الاختبار";

            quizOptions.innerHTML = "";

            quizResult.textContent =
                "حصلت على " + score + " من " + questions.length;

            nextQuestion.textContent = "إعادة الاختبار";

            nextQuestion.disabled = false;

            nextQuestion.onclick = function () {

                currentQuestion = 0;
                score = 0;

                nextQuestion.textContent = "السؤال التالي";

                nextQuestion.onclick = null;

                showQuestion();

            };

        }

    });

    showQuestion();


    // =====================================
    // 5. Back To Top Button
    // =====================================

    const topButton = document.createElement("button");

    topButton.textContent = "⬆ العودة للأعلى";

    topButton.id = "backToTop";

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 6. Emergency Highlight
    // =====================================

    document.querySelectorAll(".notice").forEach(function (notice) {

        notice.addEventListener("click", function () {

            notice.classList.toggle("notice-highlight");

        });

    });


    // =====================================
    // 7. Current Year
    // =====================================

    const footer = document.querySelector("footer");

    if (footer) {

        const year = document.createElement("p");

        year.textContent =
            "© " + new Date().getFullYear() + " سكري بوعي";

        footer.appendChild(year);

    }

});

const questions = [
  // MICROSOFT WORD — 20 ՀԱՐՑ

  {
    q: "Ո՞ր ծրագիրն է նախատեսված տեքստային փաստաթղթեր ստեղծելու համար։",
    a: ["MS Word", "PowerPoint", "Paint"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանով ենք տեքստը դարձնում թավ։",
    a: ["Italic", "Bold", "Underline"],
    c: 1
  },
  {
    q: "Ինչպե՞ս կարելի է տեքստը կենտրոնացնել։",
    a: ["Center", "Copy", "Paste"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանով ենք պատճենում ընտրված տեքստը։",
    a: ["Cut", "Copy", "Delete"],
    c: 1
  },
  {
    q: "Ո՞ր հրամանով ենք տեղադրում պատճենված տեքստը։",
    a: ["Paste", "Save", "Open"],
    c: 0
  },
  {
    q: "Ո՞ր բաժնից կարող ենք նկար տեղադրել Word-ում։",
    a: ["Insert", "Review", "View"],
    c: 0
  },
  {
    q: "Ի՞նչ է նշանակում Save հրամանը։",
    a: ["Ջնջել", "Պահպանել", "Տպել"],
    c: 1
  },
  {
    q: "Ի՞նչ է կատարում Italic հրամանը։",
    a: ["Տեքստը դարձնում է թավ", "Տեքստը դարձնում է թեք", "Փոխում է տառաչափը"],
    c: 1
  },
  {
    q: "Ո՞ր հրամանն է ընդգծում տեքստը։",
    a: ["Bold", "Underline", "Copy"],
    c: 1
  },
  {
    q: "Ո՞ր ստեղների համադրությամբ ենք պահպանում փաստաթուղթը։",
    a: ["Ctrl + C", "Ctrl + V", "Ctrl + S"],
    c: 2
  },
  {
    q: "Ի՞նչ է կատարում Undo հրամանը։",
    a: ["Չեղարկում է վերջին գործողությունը", "Տպում է փաստաթուղթը", "Փակում է ծրագիրը"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանով կարելի է տեքստը տեղափոխել այլ տեղ։",
    a: ["Cut", "Print", "Zoom"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանն է նախատեսված փաստաթուղթը տպելու համար։",
    a: ["Open", "Print", "Save"],
    c: 1
  },
  {
    q: "Ո՞ր ներդիրում կարելի է փոխել տառատեսակը։",
    a: ["Home", "View", "File"],
    c: 0
  },
  {
    q: "Ի՞նչ է կատարում Find հրամանը։",
    a: ["Գտնում է փաստաթղթում անհրաժեշտ բառը", "Ջնջում է էջը", "Փոխում է էջի գույնը"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանն է տեքստը հավասարեցնում ձախ եզրին։",
    a: ["Align Right", "Align Left", "Center"],
    c: 1
  },
  {
    q: "Ի՞նչ է նշանակում Font Size։",
    a: ["Տառի չափ", "Տառի գույն", "Տողի հեռավորություն"],
    c: 0
  },
  {
    q: "Ո՞ր ներդիրից կարելի է էջի համար ավելացնել համարակալում։",
    a: ["Insert", "Home", "Review"],
    c: 0
  },
  {
    q: "Ի՞նչ է կատարում Redo հրամանը։",
    a: ["Կրկնում է չեղարկված գործողությունը", "Ջնջում է տեքստը", "Փակում է փաստաթուղթը"],
    c: 0
  },
  {
    q: "Ո՞ր ստեղների համադրությամբ ենք ընտրում ամբողջ տեքստը։",
    a: ["Ctrl + A", "Ctrl + P", "Ctrl + X"],
    c: 0
  },

  // MICROSOFT POWERPOINT — 20 ՀԱՐՑ

  {
    q: "Ո՞ր ծրագիրն է նախատեսված սահիկաշարեր ստեղծելու համար։",
    a: ["Word", "PowerPoint", "Calculator"],
    c: 1
  },
  {
    q: "Ի՞նչ է սահիկը։",
    a: ["Ներկայացման առանձին էջ", "Տեքստի տող", "Նկարի ֆայլ"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանով ենք ավելացնում նոր սահիկ։",
    a: ["New Slide", "New Page", "New File"],
    c: 0
  },
  {
    q: "Ի՞նչ կարելի է տեղադրել սահիկում։",
    a: ["Միայն տեքստ", "Միայն նկար", "Տեքստ, նկար և այլ տարրեր"],
    c: 2
  },
  {
    q: "Ի՞նչ է սահիկների անցման էֆեկտը։",
    a: ["Սահիկների միջև անցման տեսողական ձևը", "Տեքստի գույնը", "Նկարի չափը"],
    c: 0
  },
  {
    q: "Ի՞նչ է նշանակում Animation հրամանը։",
    a: ["Սահիկի ջնջում", "Օբյեկտների շարժման և հայտնվելու էֆեկտներ", "Փաստաթղթի պահպանում"],
    c: 1
  },
  {
    q: "Ո՞ր ներդիրի միջոցով կարելի է նկար տեղադրել սահիկում։",
    a: ["Insert", "Review", "File"],
    c: 0
  },
  {
    q: "Ո՞ր ստեղնով կարելի է սկսել ցուցադրությունը սկզբից։",
    a: ["F1", "F5", "F12"],
    c: 1
  },
  {
    q: "Ի՞նչ է կատարում Duplicate Slide հրամանը։",
    a: ["Ջնջում է սահիկը", "Փոխում է սահիկի գույնը", "Ստեղծում է սահիկի կրկնօրինակը"],
    c: 2
  },
  {
    q: "Ի՞նչ նպատակ ունի Design ներդիրը։",
    a: ["Սահիկների ձևավորումը փոխելու", "Տեքստը թարգմանելու", "Ֆայլը ջնջելու"],
    c: 0
  },
  {
    q: "Ո՞ր ստեղնով կարելի է ավարտել սահիկների ցուցադրությունը։",
    a: ["Enter", "Esc", "Ctrl"],
    c: 1
  },
  {
    q: "Ի՞նչ է կատարում Layout հրամանը։",
    a: ["Փոխում է սահիկի տարրերի դասավորությունը", "Ջնջում է ամբողջ ներկայացումը", "Փակում է ծրագիրը"],
    c: 0
  },
  {
    q: "Որտե՞ղ կարելի է ընտրել սահիկների ընդհանուր գունային ձևավորումը։",
    a: ["Transitions", "Themes", "Animations"],
    c: 1
  },
  {
    q: "Ի՞նչ նպատակ ունի Slide Show ներդիրը։",
    a: ["Ներկայացումը ցուցադրելու", "Տեքստը խմբագրելու", "Նկար նկարելու"],
    c: 0
  },
  {
    q: "Ի՞նչ է կատարում Transitions ներդիրը։",
    a: ["Ավելացնում է սահիկների անցման էֆեկտներ", "Փոխում է տառատեսակը", "Ջնջում է նկարները"],
    c: 0
  },
  {
    q: "Ո՞ր հրամանն է օգտագործվում սահիկը ջնջելու համար։",
    a: ["Delete Slide", "New Slide", "Duplicate Slide"],
    c: 0
  },
  {
    q: "Ի՞նչ է նշանակում Presentation։",
    a: ["Ներկայացում", "Աղյուսակ", "Տեքստային փաստաթուղթ"],
    c: 0
  },
  {
    q: "Ինչո՞ւ է կարևոր սահիկաշարում օգտագործել կարճ և հստակ տեքստեր։",
    a: ["Տեղեկությունն ավելի հեշտ ընկալելու համար", "Սահիկները թաքցնելու համար", "Նկարները ջնջելու համար"],
    c: 0
  },
  {
    q: "Ո՞ր ստեղների համադրությամբ կարելի է արագ պահպանել ներկայացումը։",
    a: ["Ctrl + S", "Ctrl + C", "Ctrl + V"],
    c: 0
  },
  {
    q: "Ո՞րն է լավ սահիկաշարի կարևոր հատկանիշը։",
    a: ["Շատ երկար տեքստը", "Հստակ վերնագրերն ու համապատասխան նկարները", "Իրար չհամապատասխանող գույները"],
    c: 1
  }
];

// ԽԱՂԻ ՓՈՓՈԽԱԿԱՆՆԵՐ

let currentQuestion = 0;
let score = 0;
let student = "";

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const studentName = document.getElementById("studentName");
const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const questionNumber = document.getElementById("questionNumber");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

// ՍԿՍԵԼ ԽԱՂԸ

document.getElementById("startBtn").addEventListener("click", () => {
  student = studentName.value.trim();

  if (!student) {
    alert("Խնդրում եմ գրել անունդ։");
    return;
  }

  currentQuestion = 0;
  score = 0;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
});

// ՑՈՒՅՑ ՏԱԼ ՀԱՐՑԸ

function showQuestion() {
  const item = questions[currentQuestion];

  questionNumber.textContent =
    `Հարց ${currentQuestion + 1} / ${questions.length}`;

  scoreText.textContent = `⭐ ${score} միավոր`;

  questionText.textContent = item.q;
  answersBox.innerHTML = "";
  feedback.textContent = "";
  nextBtn.classList.add("hidden");

  progressBar.style.width =
    `${(currentQuestion / questions.length) * 100}%`;

  item.a.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer";
    button.textContent =
      `${String.fromCharCode(65 + index)}. ${answer}`;

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    answersBox.appendChild(button);
  });
}

// ՍՏՈՒԳԵԼ ՊԱՏԱՍԽԱՆԸ

function checkAnswer(selected, selectedButton) {
  const item = questions[currentQuestion];
  const buttons = answersBox.querySelectorAll(".answer");

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (selected === item.c) {
    score++;

    selectedButton.classList.add("correct");

    feedback.textContent = "🎉 Ճիշտ է։ Ապրե՛ս։";
    feedback.style.color = "#219653";

  } else {
    selectedButton.classList.add("wrong");
    buttons[item.c].classList.add("correct");

    feedback.textContent =
      `❌ Սխալ է։ Ճիշտ պատասխանն է՝ ${item.a[item.c]}`;

    feedback.style.color = "#d94343";
  }

  scoreText.textContent = `⭐ ${score} միավոր`;

  progressBar.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  nextBtn.classList.remove("hidden");

  if (currentQuestion === questions.length - 1) {
    nextBtn.textContent = "ՏԵՍՆԵԼ ԱՐԴՅՈՒՆՔԸ 🏆";
  } else {
    nextBtn.textContent = "ՀԱՋՈՐԴ ՀԱՐՑԸ ➜";
  }
}

// ՀԱՋՈՐԴ ՀԱՐՑԸ

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// ՑՈՒՅՑ ՏԱԼ ԱՐԴՅՈՒՆՔԸ

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  document.getElementById("resultName").textContent =
    `Աշակերտ՝ ${student}`;

  document.getElementById("finalScore").textContent =
    `${score} / ${questions.length}`;

  const title = document.getElementById("resultTitle");
  const message = document.getElementById("resultMessage");

  if (score >= 36) {
    title.textContent = "Գերազանց աշխատանք! 🏆";
    message.textContent =
      "Դու իսկական թվային գիտակ ես։ Շարունակի՛ր նույն ոգով։";

  } else if (score >= 30) {
    title.textContent = "Շատ լավ արդյունք! 🌟";
    message.textContent =
      "Դու լավ ես տիրապետում Word և PowerPoint ծրագրերին։";

  } else if (score >= 24) {
    title.textContent = "Լավ փորձ էր! 👍";
    message.textContent =
      "Կրկնիր դասը և փորձիր կրկին։";

  } else {
    title.textContent = "Շարունակի՛ր սովորել! 💪";
    message.textContent =
      "Մի՛ հանձնվիր։ Կրկնիր թեման և նորից փորձիր։";
  }
}

// ԿՐԿԻՆ ՍԿՍԵԼ ԽԱՂԸ

document.getElementById("restartBtn").addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");

  studentName.value = "";

  currentQuestion = 0;
  score = 0;

  progressBar.style.width = "0%";
});

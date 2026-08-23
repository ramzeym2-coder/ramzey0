const questions = [

    {
        question: "What was the first little thing about me that caught your attention? 👀❤️",
        choices: [
            "My smile",
            "The way I talked",
            "My personality",
            "Something you still can't explain ❤️"
        ]
    },

    {
        question: "Be honest... who do you think fell first? 😭",
        choices: [
            "You did",
            "I did",
            "We both did",
            "We accidentally fell together 💀❤️"
        ]
    },

    {
        question: "What do I do that makes you smile without even trying? 🥹",
        choices: [
            "Make you laugh",
            "Randomly check on you",
            "Say something stupid 😭",
            "Just being myself"
        ]
    },

    {
        question: "If we could magically remove the distance for one day, what would you want us to do first? 🥹",
        choices: [
            "Hug for way too long 🫂",
            "Go somewhere together",
            "Just sit and talk",
            "Honestly... I don't think I'd let you leave 😭❤️"
        ]
    },

    {
        question: "Which one of these would make you think of me instantly? 👀❤️",
        choices: [
            "A song 🎵",
            "A random inside joke",
            "Someone saying something I would say 😭",
            "A completely random thing that somehow reminds you of me"
        ]
    },

    {
        question: "What do you think is my biggest weakness when it comes to you? 👀",
        choices: [
            "I can't stay mad at you",
            "I worry about you too much",
            "I always want to make you happy",
            "You can make me smile way too easily 😭❤️"
        ]
    },

    {
        question: "What's something I do that you secretly find adorable? 🥹",
        choices: [
            "My reactions",
            "The way I talk",
            "When I get excited about something",
            "When I'm trying to make you happy ❤️"
        ]
    },

    {
        question: "If our relationship had a little symbol, what would it be? ✨",
        choices: [
            "❤️",
            "🌙",
            "🫂",
            "Something only we would understand"
        ]
    },

    {
        question: "If we could make one memory together right now, what would you choose? 🌎",
        choices: [
            "A random adventure",
            "A quiet night together",
            "A day full of laughter",
            "Something we'd remember forever ❤️"
        ]
    },

    {
        question: "What's one thing about us that you hope never changes? 🥹",
        choices: [
            "How comfortable we are together",
            "How we make each other laugh",
            "How we care about each other",
            "The little things that make us us ❤️"
        ]
    },

    {
        question: "What's your favorite way I show you that I care? ❤️",
        choices: [
            "Checking on you",
            "Listening to you",
            "Making you laugh",
            "Being there when you need me"
        ]
    },

    {
        question: "If you could pause one moment with me and stay there a little longer, what kind of moment would it be? 🌙",
        choices: [
            "When we're laughing",
            "When we're talking late",
            "When everything feels peaceful",
            "Any moment where it's just us ❤️"
        ]
    },

    {
        question: "What do you think I love the most about your body? 👀❤️",
        text: true
    },

    {
        question: "What's something about me you think you'll never get tired of? 🥹",
        choices: [
            "My voice",
            "My random thoughts",
            "My jokes",
            "Just having me around ❤️"
        ]
    },

    {
        question: "If we had a whole night with nothing to worry about, what would you want to do with me? 🌙",
        choices: [
            "Talk for hours",
            "Watch something together",
            "Go somewhere and explore",
            "Stay together until we fall asleep ❤️"
        ]
    },

    {
        question: "What's one tiny thing about us that makes you think, 'yeah... that's so us'? 😭❤️",
        choices: [
            "Our inside jokes",
            "The way we talk",
            "Our random conversations",
            "Something nobody else would understand"
        ]
    },

    {
        question: "If you could keep one thing from us in a little box forever, what would you keep? 🎁",
        choices: [
            "Our funniest memory",
            "Our sweetest conversation",
            "A picture of us",
            "The feeling of being loved by each other ❤️"
        ]
    },

    {
        question: "If you had to describe what being with me feels like using one choice... 🥹",
        choices: [
            "Home",
            "Peace",
            "Happiness",
            "A beautiful kind of chaos 😭❤️"
        ]
    },

    {
        question: "If I asked you for one thing right now, what would you give me? 🫂",
        choices: [
            "A hug",
            "A kiss",
            "Your biggest smile",
            "\"Whatever you want, silly\" ❤️"
        ]
    },

    {
        question: "Last one... and think about this one for a second. ❤️ If you could choose one thing for us to have more of, what would it be?",
        choices: [
            "More laughs together 😂",
            "More memories 🌎",
            "More time together 🫂",
            "More of us ❤️"
        ]
    },

    {
        question: "If you could do anything to me, what would it be? 👀❤️",
        text: true
    }

];


let currentQuestion = 0;
let userAnswers = [];


const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const final = document.getElementById("final");

const startButton = document.getElementById("startButton");

const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");
const questionIndex = document.getElementById("questionIndex");

const answersContainer = document.getElementById("answers");

const textAnswer = document.getElementById("textAnswer");
const writtenAnswer = document.getElementById("writtenAnswer");

const progressFill = document.getElementById("progressFill");

// 🎵 Background music
const backgroundMusic =
    document.getElementById("backgroundMusic");


function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(element => {
        element.classList.remove("active");
    });

    screen.classList.add("active");
}


startButton.addEventListener("click", () => {

    currentQuestion = 0;
    userAnswers = [];

    // Start music when she presses Start
    if (backgroundMusic) {

        backgroundMusic.volume = 0.5;

        backgroundMusic.play().catch(error => {
            console.log("Music could not start:", error);
        });

    }

    showScreen(quiz);

    displayQuestion();
});


function displayQuestion() {

    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionNumber.textContent = currentQuestion + 1;

    questionIndex.textContent =
        String(currentQuestion + 1).padStart(2, "0");

    progressFill.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersContainer.innerHTML = "";

    textAnswer.classList.add("hidden");

    writtenAnswer.value = "";


    if (current.text) {

        textAnswer.classList.remove("hidden");

        setTimeout(() => {
            writtenAnswer.focus();
        }, 300);

        return;
    }


    current.choices.forEach(choice => {

        const button = document.createElement("button");

        button.className = "answer-button";

        button.textContent = choice;

        button.addEventListener("click", () => {
            saveAnswer(choice);
        });

        answersContainer.appendChild(button);

    });
}


function saveAnswer(answer) {

    userAnswers.push({

        questionNumber: currentQuestion + 1,

        question: questions[currentQuestion].question,

        answer: answer

    });


    localStorage.setItem(
        "girlfriendQuizAnswers",
        JSON.stringify(userAnswers)
    );


    // Q13 special reveal
    if (currentQuestion === 12) {

        showLoveReveal();

        return;
    }


    goToNextQuestion();
}


function showLoveReveal() {

    answersContainer.innerHTML = "";

    textAnswer.classList.add("hidden");

    questionText.innerHTML = `
        <div style="
            color:#ff91c9;
            font-size:13px;
            letter-spacing:3px;
            margin-bottom:22px;
        ">
            WHAT I ACTUALLY THINK ❤️
        </div>

        <div style="
            font-size:32px;
            line-height:1.5;
        ">
            Nothing.<br>
            I love everything about you. ❤️
        </div>
    `;


    setTimeout(() => {

        currentQuestion++;

        displayQuestion();

    }, 3500);
}


function goToNextQuestion() {

    currentQuestion++;


    if (currentQuestion >= questions.length) {

        finishQuiz();

        return;
    }


    setTimeout(() => {

        displayQuestion();

    }, 250);
}


writtenAnswer.addEventListener("keydown", event => {

    if (event.key !== "Enter") {
        return;
    }

    event.preventDefault();


    const answer =
        writtenAnswer.value.trim();


    if (!answer) {

        writtenAnswer.focus();

        return;
    }


    saveAnswer(answer);

});


function finishQuiz() {

    showScreen(final);

    progressFill.style.width = "100%";

}
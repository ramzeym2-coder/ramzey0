const answerList =
    document.getElementById("answerList");

const clearButton =
    document.getElementById("clearAnswers");


function loadAnswers() {

    const saved =
        localStorage.getItem(
            "girlfriendQuizAnswers"
        );


    if (!saved) {

        answerList.innerHTML = `
            <div class="no-answers">
                No answers yet ❤️
            </div>
        `;

        return;
    }


    const answers =
        JSON.parse(saved);


    answerList.innerHTML = "";


    answers.forEach(item => {

        const card =
            document.createElement("div");

        card.className =
            "answer-card";


        card.innerHTML = `
            <div class="answer-number">
                QUESTION ${String(item.questionNumber).padStart(2, "0")}
            </div>

            <h2>
                ${escapeHTML(item.question)}
            </h2>

            <p>
                ${escapeHTML(item.answer)}
            </p>
        `;


        answerList.appendChild(card);

    });

}


function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


clearButton.addEventListener(
    "click",
    () => {

        const confirmed =
            confirm(
                "Delete all saved answers?"
            );

        if (!confirmed) {
            return;
        }

        localStorage.removeItem(
            "girlfriendQuizAnswers"
        );

        loadAnswers();

    }
);


loadAnswers();
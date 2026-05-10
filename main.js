// https://opentdb.com/api.php?amount=10&category=21&difficulty=hard&type=multiple

const formSelector = document.querySelector("#quizOptions");
const rowData = document.querySelector("#rowData");
const categorySelector = document.querySelector("#categoryMenu");
const difficultyOptions = document.querySelector("#difficultyOptions");
const questionsNumber = document.querySelector("#questionsNumber");
const startQuiz = document.querySelector("#startQuiz");

let allQuestions;
let myQuiz;

async function start() {
    const options = {
        category: categorySelector.value,
        difficultyOptions: difficultyOptions.value,
        questionsNum: questionsNumber.value,
    }
    myQuiz = new quiz(options)

    allQuestions = await myQuiz.fetchApi()
    console.log(allQuestions)

    const currentQuestion = new Questions(0)
    console.log(currentQuestion)
    currentQuestion.display()
}


class quiz {
    constructor({ category, difficultyOptions, questionsNum }) {
        this.category = category;
        this.difficultyOptions = difficultyOptions;
        this.questionsNum = questionsNum
        this.score = 0
    }



    fetchApi = async () => {
        try {
            const response = await fetch(`https://opentdb.com/api.php?amount=${this.questionsNum}&category=${this.category}&difficulty=${this.difficultyOptions}`)
            const data = await response.json()
            formSelector.classList.replace("d-flex", "d-none")
            return data.results

        }
        catch (err) {
            console.log(err)
        }
    }


    finish() {
        rowData.innerHTML = `
           <div class="question shadow-lg col-lg-12  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3" >
           <h2 class="mb-0 text-center">
           ${
           myQuiz.score === allQuestions.length
           ? "Excellent 😍"
           : myQuiz.score > 0
           ? `Your Score is ${myQuiz.score} of ${allQuestions.length}`
           : "Better Luck Next Time 😊"
           }
           </h2>
           <button class="again btn btn-primary rounded-pill"><i class="bi bi-arrow-repeat"></i> Try Again</button></div >
            `
            again = document.querySelector(".again").addEventListener("click",()=>{
                location.reload()
            })
        }
}

class Questions {
    constructor(index) {
        this.index = index
        this.question = allQuestions[index].question
        this.category = allQuestions[index].category
        this.correct_answer = allQuestions[index].correct_answer
        this.incorrect_answers = allQuestions[index].incorrect_answers
        this.allanswers = [this.correct_answer, ...this.incorrect_answers].sort()
        this.isanswered = false
    }

    display = () => {
        rowData.innerHTML = `
         <div
           class="question shadow-lg col-md-8 offset-md-2  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3 animate__animated animate__bounceIn">
           <div class="w-100 d-flex justify-content-between">
           <span class="btn btn-category">${this.category}</span>
           <span class="fs-6 btn btn-questions"> ${this.index + 1} of ${allQuestions.length} Questions</span>
           </div>
           <h2 class="text-capitalize h4 text-center">${this.question} </h2>
           <ul class="choices w-100 list-unstyled m-0 d-flex flex-wrap text-center">
                 ${this.allanswers.map((ele) => `<li>${ele}</li>`).join("")}
           </ul>
           <h2 class="text-capitalize text-center score-color h3 fw-bold"><i class="bi bi-emoji-laughing"></i> Score: ${myQuiz.score}</h2>
           </div>
        `
        const allChoice = document.querySelectorAll("ul li")

        allChoice.forEach((ele) => {
            ele.addEventListener("click", () => {
                this.checkAnswer(ele)
            })
        })
    }

    checkAnswer = (ele) => {
        if (!this.isanswered) {
            this.isanswered = true
            if (ele.innerHTML === this.correct_answer) {
                ele.classList.add("correct", "animate__animated", "animate__pulse")
                myQuiz.score++
            }
            else {
                ele.classList.add("wrong", "animate__animated", "animate__shakeX")
            }

            setTimeout(() => {
                this.nextQuestion()
            }, 1000)

        }
    }

    nextQuestion = () => {
        this.index++
        if (this.index < allQuestions.length) {
            const nextQuest = new Questions(this.index)
            nextQuest.display()
        }
        else {
            console.log("Qustions Finished")
            myQuiz.finish()
        }
    }
}

startQuiz.addEventListener("click", start)
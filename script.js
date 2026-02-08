const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')

// question & answer
const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonElement = document.getElementById('answer-buttons')

// shuffle the question
let shuffledQuestions, currentQuestionIndex;
let quizScore = 0;


// start button
startButton.addEventListener('click', startGame)

//next button
nextButton.addEventListener('click', () =>{
    currentQuestionIndex++
    setNextQuestion()
})


// start game
function startGame(){
    startButton.classList.add('hide')
    shuffledQuestions = questions.sort(() => Math.random() -0.5)
    currentQuestionIndex = 0;
    questionContainerElement.classList.remove('hide')
    setNextQuestion()
    quizScore = 0
}


// set next question
function setNextQuestion(){
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex])
}


// show question
function showQuestion(question){
    questionElement.innerText = question.question;
    question.answers.forEach((answer) =>{
        const button = document.createElement('button')
        button.innerText = answer.text;
        button.classList.add('btn')
        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener('click', selectAnswer)
        answerButtonElement.appendChild(button)
    })
}


// reset
function resetState(){
    clearStatusClass(document.body)
    nextButton.classList.add('hide')
    while(answerButtonElement.firstChild){
        answerButtonElement.removeChild(answerButtonElement.firstChild)
    }
}


// select answer
function selectAnswer(e){
    const selectedButton = e.target
    const correct = selectedButton.dataset.correct

    setStatusClass(document.body, correct)
    Array.from(answerButtonElement.children).forEach((button)=>{
        setStatusClass(button, button.dataset.correct)
    })
    if(shuffledQuestions.length > currentQuestionIndex +1){
        nextButton.classList.remove("hide")
    }
    else{
        startButton.innerText = "Restart"
        startButton.classList.remove("hide")
    }
    if(selectedButton.dataset = correct){
        quizScore++
    }
    document.getElementById('right-answers').innerText=quizScore
}


// set status
function setStatusClass(element, correct){
    clearStatusClass(element)
    if(correct){
        element.classList.add("correct")
    }
    else{
        element.classList.add("wrong")
    }
}



// clear status
function clearStatusClass(element){
    element.classList.remove('correct')
    element.classList.remove('wrong')
}


// questions & answers
const questions = [
    {
        question: 'Which one of these is a JavaScript Framework?',
        answers :[
            { text: 'Python', correct: false },
            { text: 'Django', correct: false },
            { text: 'React', correct: true },
            { text: 'Eclipse', correct: false }
        ],
    },
    {
        question: 'When an operator’s value is NULL, the typeof returned by the unary operator is:',
        answers :[
            { text: 'Boolean', correct: false },
            { text: 'Undefined', correct: false },
            { text: 'Object', correct: true },
            { text: 'Integer', correct: false }
        ],
    },
    {
        question: 'What is 4*3 ?',
        answers :[
            { text: '6', correct: false },
            { text: '12', correct: true }
        ],
    },
]
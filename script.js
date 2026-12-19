let scored = 0;
let qindex = 0;
const startButton = document.getElementById("start-btn");
const queselement = document.getElementById("ques");
const answerButtons = document.querySelectorAll(".a-btn");
const resultelement = document.getElementById("result");
const scoreelement = document.getElementById("score");

let questionares = [
    {
        question: "What does HTML stand for?",
        options: [ "Hyper text markup language",
                    "Hyper text makeup language",
                    "High text machine language",
                    "High text markup language" ],
        answer: "Hyper text markup language"
    },
    {
        question: "When is my b'day?",
        options: [ "august 11th",
                   "august 9th",
                   "august 10th",
                   "august 12th" ],
        answer: "august 10th"
    },
    {
        question: "How old am I?",
        options: [ "18",
                   "19",
                   "20",
                   "21" ],
        answer: "20"
    },
    {
        question: "What's my more liked hobby?",
        options: [ "Scrolling insta",
                   "Dancing",
                   "Playing games",
                   "Chitchating" ],
        answer: "Playing games"
    },
    {
        question: "What's my go to food?",
        options: [ "Dosa",
                   "Biryani",
                   "Shawarma",
                   "Chowmein/Maggie" ],
        answer: "Dosa"
    }
];

startButton.addEventListener("click", function() {
    scored = 0;
    qindex = 0;
    document.getElementById("ans-btn").style.display = "grid";
    document.getElementById("start-btn").style.display = "none";
    queselement.textContent = (qindex+1) + ". " + questionares[qindex].question;
    answerButtons.forEach(function(button, index){
            button.disabled = false;
            button.textContent = questionares[qindex].options[index];
            button.classList.remove("correct", "wrong");
        });
        scoreelement.textContent = " " ;
});

answerButtons.forEach(function(button){
    button.addEventListener("click", function() {
        if(button.disabled) return;
        answerButtons.forEach(function(button){
            button.disabled = true;
        });
        if(button.textContent === questionares[qindex].answer) {
            scored++;
            button.classList.add("correct");
            //resultelement.textContent = "Correct answer";
        }
        else{
            button.classList.add("wrong");

            answerButtons.forEach(function(button){
                if(button.textContent === questionares[qindex].answer){
                    button.classList.add("correct");
                }
            });
        }
        setTimeout(function() {
           // Move to the next question here
            qindex++;
        if(qindex == questionares.length) {
            if(scored >= 4) queselement.textContent = "U know me very well!😭"; 
            else queselement.textContent = "We should hangout more ofter🥲"; 
            scoreelement.textContent = "Your score is : " + scored + "/" + questionares.length;
            document.getElementById("ans-btn").style.display = "none";
            document.getElementById("start-btn").style.display = "block";
        }
        else{
        queselement.textContent = (qindex+1) + ". " + questionares[qindex].question;
        answerButtons.forEach(function(button, index){
             button.classList.remove("correct", "wrong");
            button.textContent = questionares[qindex].options[index];
        });
        answerButtons.forEach(function(button){
            button.disabled = false;
        });
        document.getElementById("ans-btn").style.display = "grid";
        }
        }, 1200);
       
    });
});

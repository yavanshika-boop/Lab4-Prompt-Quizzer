
// Quiz questions and answers
let quizQuestions = [
    { question: "What is the capital of India?", answer: "delhi" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "Who is the President of Russia?", answer: "vladimir putin" },
    { question: "Which language is used for web development?", answer: "javascript" }
];

// Function to start the quiz
function runQuiz() {

    let score = 0;

    // Ask questions one by one
    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        // Convert answer to lowercase and remove spaces
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct Answer!");
            score++;
        } 
        else {
            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Show final score
    alert("Quiz Completed! Your score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();


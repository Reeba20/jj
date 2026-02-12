"use client";
import { useState } from 'react';
import '../styles/main.css';

const questions = [
    {
        id: 1,
        question: "Do you know how much I love you?",
        options: ["A little", "A lot!", "Infinity"],
        correctAnswer: "Infinity"
    },
    {
        id: 2,
        question: "When do we propose each other?",
        options: ["Jan 10", "Feb 10", "Dec 10"],
        correctAnswer: "Jan 10"
    },
    {
        id: 3,
        question: "What was the color of the dress I wore when we played the drama in sunday school?",
        options: ["Red", "Blue", "Green"],
        correctAnswer: "Red"
    },
    {
        id: 4,
        question: "Who said I Love You first?",
        options: ["Me", "You", "Both of us"],
        correctAnswer: "Me"
    },
    {
        id: 5,
        question: "Are you ready to see something special?",
        options: ["No", "Maybe", "YES!"],
        correctAnswer: "YES!"
    }
];

export default function IntroQuestions({ onComplete }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [isExiting, setIsExiting] = useState(false);
    const [errorMSG, setErrorMSG] = useState("");

    const handleAnswer = (option) => {
        const currentQuestion = questions[currentQuestionIndex];
        if (option !== currentQuestion.correctAnswer) {
            setErrorMSG("Ops! Wrong answer! Try again 😘");
            return;
        }
        setErrorMSG("");
        setIsExiting(true);
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setIsExiting(false);
            } else {
                onComplete();
            }
        }, 500); // Wait for exit animation
    };

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className={`container-fluid bgOne center ${isExiting ? 'fade-out' : 'fade-in'}`} style={{ position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 1000 }}>
            <div className="container w-100 text-center">
                <h2 data-aos="fade-up" className="mb-5">{currentQuestion.question}</h2>

                <div className="d-flex justify-content-center gap-3 flex-wrap">
                    {currentQuestion.options.map((option, index) => (
                        <button
                            key={index}
                            className="btn btn-light"
                            data-aos="fade-up"
                            data-aos-delay={index * 100 + 200}
                            onClick={() => handleAnswer(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
                {errorMSG && <p className="mt-3 text-danger fs-4fw-bold" style={{ color: 'red', fontWeight: 'bold' }}>{errorMSG}</p>}
            </div>
        </div>
    );
}

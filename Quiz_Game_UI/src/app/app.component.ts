import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',


})
export class AppComponent {
  title = 'quiz_game_app';

  questions = [

    {
      question: "What is the only mammal capable of true, sustained flight?",
      answers: [
        "A) Flying squirrel",
        "B) Sugar glider",
        "C) Bat",
        "D) Lemur"
      ],
      correctAnswer: "C) Bat"
    },
    {
      question: "What is the fastest land animal in the world?",
      answers: [
        "A) Lion",
        "B) Cheetah",
        "C) Pronghorn antelope",
        "D) Tiger"
      ],
      correctAnswer: "B) Cheetah"
    },

    {
      question: "Who painted the Mona Lisa?",
      answers: [
        "A) Vincent van Gogh",
        "B) Pablo Picasso",
        "C) Leonardo da Vinci",
        "D) Claude Monet"
      ],
      correctAnswer: "C) Leonardo da Vinci"
    },

    {
      question: "Which planet is known as the Red Planet?",
      answers: [
        "A) Venus",
        "B) Saturn",
        "C) Mars",
        "D) Jupiter"
      ],
      correctAnswer: "C) Mars"
    },

    {
      question: "What is the longest river in the world?",
      answers: [
        "A) Amazon River",
        "B) Nile River",
        "C) Yangtze River",
        "D) Mississippi River"
      ],
      correctAnswer: "B) Nile River"
    }
  ];

  indexCurrentQuestion = 0;
  selectedAnswer = "";
  isCorrect: boolean | null = null;
  score = 0;

  get currentQuestion() {
    return this.questions[this.indexCurrentQuestion];
  }

  selectAnswer(answer: string) {
    if (this.selectedAnswer !== "") {
      return;
    }
    this.selectedAnswer = answer;
    this.isCorrect = answer === this.currentQuestion.correctAnswer;
    if (this.isCorrect === true)
      this.score++;

  }

  nextquestion() {
    if (this.indexCurrentQuestion < this.questions.length - 1) {
      this.indexCurrentQuestion++;
      this.selectedAnswer = "";
      this.isCorrect = null;

    }
  }
  

  
}

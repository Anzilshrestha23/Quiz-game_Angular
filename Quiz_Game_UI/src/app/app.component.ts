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
    },
    {
      question: "What is the capital city of France?",
      answers: [
        "A) London",
        "B) Berlin",
        "C) Paris",
        "D) Madrid",

      ],
      correctAnswer: "C) Paris"
    },
    {
      "question": "Which organ is responsible for pumping blood throughout the human body?",
      "answers": [
        "A) Lungs",
        "B) Liver",
        "C) Heart",
        "D) Brain"
      ],
      "correctAnswer": "C) Heart"
    },

    {
      "question": "Which country is home to the kangaroo?",
      "answers": [
        "A) South Africa",
        "B) Australia",
        "C) New Zealand",
        "D) Canada"
      ],
      "correctAnswer": "B) Australia"
    },
    {
      "question": "What is the smallest prime number?",
      "answers": [
        "A) 0",
        "B) 1",
        "C) 2",
        "D) 3"
      ],
      "correctAnswer": "C) 2"
    },
    {
      "question": "What is the capital city of Japan?",
      "answers": [
        "A) Beijing",
        "B) Seoul",
        "C) Kyoto",
        "D) Tokyo"
      ],
      "correctAnswer": "D) Tokyo"
    },
    {
      "question": "Which instrument is used to measure atmospheric pressure?",
      "answers": [
        "A) Thermometer",
        "B) Barometer",
        "C) Anemometer",
        "D) Hygrometer"
      ],
      "correctAnswer": "B) Barometer"
    },
    {
      "question": "How many bones are there in an adult human body?",
      "answers": [
        "A) 156",
        "B) 206",
        "C) 256",
        "D) 306"
      ],
      "correctAnswer": "B) 206"
    },
    {
      "question": "Which is the smallest ocean in the world?",
      "answers": [
        "A) Indian Ocean",
        "B) Pacific Ocean",
        "C) Atlantic Ocean",
        "D) Arctic Ocean"
      ],
      "correctAnswer": "D) Arctic Ocean"
    },
    {
      "question": "What is the currency used in the United Kingdom?",
      "answers": [
        "A) Euro",
        "B) Dollar",
        "C) Pound Sterling",
        "D) Yen"
      ],
      "correctAnswer": "C) Pound Sterling"
    },
    {
      "question": "Which planet is closest to the Sun?",
      "answers": [
        "A) Venus",
        "B) Earth",
        "C) Mercury",
        "D) Mars"
      ],
      "correctAnswer": "C) Mercury"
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

  restartQuiz() {
    this.indexCurrentQuestion = 0;
    this.selectedAnswer = "";
    this.isCorrect = null;
    this.score = 0;
  }
}

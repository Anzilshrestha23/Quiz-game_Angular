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
  question1 = "What is the only mammal capable of true, sustained flight?"
  answers = [
    "A) Flying squirrel",
    "B) Sugar glider",
    "C) Bat",
    "D) Lemur",
  ]
  selectedAnswer = "";
  selectAnswer(answer: string){
    console.log(answer);
    this.selectedAnswer=answer;
  }
}

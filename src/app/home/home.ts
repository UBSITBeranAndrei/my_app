import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  appTitle: string = 'Welcome to Angular';
  userImageUrl: string = 'https://www.w3schools.com/howto/img_avatar.png';
  isHighlighted: boolean = true;
  currentDate: Date = new Date();
  buttonText: string = 'Click Me!';
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-interaction',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-interaction.html',
  styleUrls: ['./user-interaction.css']
})
export class UserInteractionComponent {
  message: string = 'Click the button!';
  clickCount: number = 0;
  hoverStatus: string = 'Not hovering';
  inputValue: string = '';

  // Event 1: Button click
  onButtonClick(): void {
    this.clickCount++;
    this.message = `Button clicked ${this.clickCount} times!`;
  }

  // Event 2: Mouse enter
  onMouseEnter(): void {
    this.hoverStatus = 'You are hovering!';
  }

  // Event 3: Mouse leave
  onMouseLeave(): void {
    this.hoverStatus = 'Not hovering';
  }

  // Event 4: Input change
  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.inputValue = target.value;
    console.log('Input changed:', target.value);
  }
}
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {
  @Input() userName: string = ''; // •	@Input() — parent sends data to child. @Input will be define into child
  @Input() userAge: number = 0;
}

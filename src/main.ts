import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ParentComponent } from './app/components/parent-component/parent-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `
    <app-parent-component>Hello from {{ name }}!</app-parent-component>`,
})
export class App {
  name = 'Angular';
  counter = signal(0);
}

bootstrapApplication(App);

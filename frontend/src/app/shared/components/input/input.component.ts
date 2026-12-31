import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-input',
  standalone: true,
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {
  @Input() label = '';
  @Input() placeholder = 'Enter text';
  @Input() value = '';
  @Input() type = 'text';
  @Input() disabled = false;
  @Input() id = '';
  @Input() name = '';
  @Input() inputClass = '';

  @Output() valueChange = new EventEmitter<string>();
  @Output() changed = new EventEmitter<string>();

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.valueChange.emit(this.value);
  }

  onChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.changed.emit(input.value);
  }
}

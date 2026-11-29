import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appAppConfirm]',
  host: {
    '(click)': 'onClick($event)'
  }
})

export class AppConfirm {
  message = input('Are you sure?', { alias: 'appAppConfirm' });
    confirmed = output<void>();

  onClick(event: Event) {
    event.preventDefault();
    if (confirm(this.message())) {
      this.confirmed.emit();
    }
  }
}

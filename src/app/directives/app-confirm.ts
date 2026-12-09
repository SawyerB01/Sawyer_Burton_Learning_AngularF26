import { Directive, input, output, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appAppConfirm]',
  host: {
    '(click)': 'onClick($event)'
  }
})

export class AppConfirm {
  private dialog = inject(MatDialog);
  message = input('Are you sure?', { alias: 'appAppConfirm' });
    confirmed = output<void>();

onClick(event: Event) {
  event.preventDefault();

  const dialogRef = this.dialog.open(ConfirmDialog, {
    data: this.message()
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result === true) {
      this.confirmed.emit();
    }
  });
}
}

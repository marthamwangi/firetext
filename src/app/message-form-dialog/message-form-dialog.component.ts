import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-message-form-dialog',
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './message-form-dialog.component.html',
  styleUrl: './message-form-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true, // Make sure it's standalone
})
export class MessageFormDialog {
  private dialogRef = inject(MatDialogRef<MessageFormDialog>);
  private fb = inject(FormBuilder);

  messageForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.maxLength(100)]],
  });

  onSubmit(): void {
    if (this.messageForm.valid) {
      this.dialogRef.close(this.messageForm.value);
    }
  }

  onClose(): void {
    this.dialogRef.close();
  }
}

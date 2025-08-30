import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MessageFormDialog } from '../message-form-dialog/message-form-dialog.component';
import { MatTableModule } from '@angular/material/table';
import { DatePipe, SlicePipe } from '@angular/common';
import { toObservable } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-messages',
  imports: [
    MatDialogModule,
    MatTableModule,
    DatePipe,
    SlicePipe,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Messages {
  messages = signal([
    {
      id: '1',
      email: 'test1@example.com',
      message: 'This is the first test message. It is a bit longer to test the trimming functionality in the table. Let\'s make it even longer to ensure it goes beyond 100 characters.',
      date: new Date('2023-10-26T10:00:00Z'),
    },
    {
      id: '2',
      email: 'test2@example.com',
      message: 'This is the second test message.',
      date: new Date('2023-10-26T10:05:00Z'),
    },
    {
      id: '3',
      email: 'test3@example.com',
      message: 'A short message.',
      date: new Date('2023-10-26T10:10:00Z'),
    },
  ]);
  messagesDataSource = toObservable(this.messages);

  displayedColumns: string[] = ['id', 'email', 'message', 'date'];

  constructor(public dialog: MatDialog) { }

  openMessageDialog(): void {
    const dialogRef = this.dialog.open(MessageFormDialog, {
      width: '40%',
    });
  }

  deleteAllMessages(): void {
    //confirm the user wants to delete all messages
    const confirm = window.confirm('Are you sure you want to delete all messages?');
    if (!confirm) {
      return;
    }
    this.messages.set([]);
  }
}

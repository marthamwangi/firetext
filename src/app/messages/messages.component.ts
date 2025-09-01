import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { DatePipe, SlicePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { filter, tap } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { MessagesActions } from '../store/action-types';
import { selectMessagesList, AppState } from '../store/messages/messages.selector';
import { MessageFormDialog } from '../message-form-dialog/message-form-dialog.component';
import { ConfirmationDialogComponent } from '../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-messages',
  imports: [
    MatDialogModule,
    MatTableModule,
    DatePipe,
    SlicePipe,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Messages implements OnInit {
  private dialog = inject(MatDialog);
  private store = inject(Store<AppState>);

  messages$ = this.store.select(selectMessagesList);

  displayedColumns: string[] = ['id', 'email', 'message', 'date'];

  ngOnInit(): void {
    this.store.dispatch(MessagesActions.loadMessagesRequest());

  }

  openMessageDialog(): void {
    const dialogRef = this.dialog.open(MessageFormDialog, {
      width: '40%',
    });

    dialogRef.afterClosed().pipe(
      filter(result => !!result),
      tap(result => {
        this.store.dispatch(
          MessagesActions.addMessageRequest({
            message: {
              message: result.message,
              email: result.email,
            },
          })
        );
      })
    ).subscribe();
  }

  deleteAllMessages(): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '300px',
      data: {
        title: 'Delete All Messages',
        message: 'Are you sure you want to delete all messages?',
      },
    });

    dialogRef.afterClosed().pipe(
      filter(result => result)
    ).subscribe(() => {
      this.store.dispatch(MessagesActions.deleteAllMessagesRequest());
    });
  }
}

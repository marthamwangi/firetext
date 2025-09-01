import { AfterViewInit, ChangeDetectionStrategy, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { DatePipe, SlicePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { filter, tap } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { MessagesActions } from '../store/action-types';
import { selectMessagesList, AppState } from '../store/messages/messages.selector';
import { MessageFormDialog } from '../message-form-dialog/message-form-dialog.component';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Email } from '../models/messages/email.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Actions, ofType } from '@ngrx/effects';
@Component({
  selector: 'app-messages',
  imports: [
    MatDialogModule,
    MatTableModule,
    DatePipe,
    SlicePipe,
    MatIconModule,
    MatButtonModule,
    MatPaginatorModule,
  ],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Messages implements OnInit, AfterViewInit {
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);
  private store = inject(Store<AppState>);
  private actions$ = inject(Actions);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  dataSource = new MatTableDataSource<Email>();

  displayedColumns: string[] = ['id', 'email', 'message', 'date'];

  ngOnInit(): void {
    this.store.dispatch(MessagesActions.loadMessagesRequest());

    this.store.select(selectMessagesList).subscribe(messages => {
      this.dataSource.data = messages;
    });

    this.actions$.pipe(
      ofType(MessagesActions.addMessageSuccess)
    ).subscribe(() => {
      this.snackBar.open('Message added successfully!', 'Dismiss', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });
    });

    this.actions$.pipe(
      ofType(MessagesActions.addMessageFailure)
    ).subscribe(() => {
      this.snackBar.open('Failed to add message.', 'Dismiss', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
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
}

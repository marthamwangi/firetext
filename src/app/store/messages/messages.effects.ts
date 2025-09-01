import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { MessagesService } from "../../messages/messages.service";
import { catchError, concatMap, map, tap } from "rxjs/operators";
import { addDoc, collection, Firestore } from "@angular/fire/firestore";
import { MessagesActions } from "../action-types";
import { LoadingService } from "../../shared/components/loading/loading.service";
import { from, of } from "rxjs";

@Injectable({
    providedIn: "root"
  })
  
  export class MessagesEffects {
    private actions$ = inject(Actions);
    private messagesService = inject(MessagesService);
    private firestore = inject(Firestore);
    private loading = inject(LoadingService);

  addMessage$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(MessagesActions.addMessageRequest),
      tap(() => this.loading.loadingOn()),
      concatMap(action => {
        return from(this.messagesService.addMessage(action.message)).pipe(
          map(() => MessagesActions.addMessageSuccess({ message: action.message, success: true })),
          catchError(error => of(MessagesActions.addMessageFailure({ error })))
        );
      }),
      tap(() => this.loading.loadingOff()),
      catchError(error => of(MessagesActions.addMessageFailure({ error })))
    )
  });

  loadMessages$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(MessagesActions.loadMessagesRequest),
      tap(() => this.loading.loadingOn()),
      concatMap(() => this.messagesService.getMessages()),
      tap(() => this.loading.loadingOff()),
      map(messages => MessagesActions.loadMessagesSuccess({ messages })),
    )
  });
}

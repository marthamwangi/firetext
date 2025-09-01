import { createSelector } from '@ngrx/store';
import { Email } from '../../models/messages/email.model';

export interface MessagesState {
  messages: Email[];
  isLoading: boolean;
}

export interface AppState {
  messages: MessagesState;
}

export const selectMessagesState = (state: AppState) => state.messages;

export const selectMessagesList = createSelector(
  selectMessagesState,
  (state: MessagesState) => state.messages
);
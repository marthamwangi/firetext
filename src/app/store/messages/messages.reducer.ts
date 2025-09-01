import { createReducer, on } from '@ngrx/store';
import { Email } from '../../models/messages/email.model';
import { addMessageSuccess, loadMessagesFailure, loadMessagesSuccess } from './messages.action';

export interface MessagesState {
  messages: Email[];
  isLoading: boolean;
}

export const initialState: MessagesState = {
  messages: [],
  isLoading: false,
};

export const messagesReducer = createReducer(
  initialState,
  on(addMessageSuccess, (state, { message, success }) => ({ ...state, messages: [...state.messages, message], isLoading: success })),
  on(loadMessagesSuccess, (state, { messages }) => {
    const updatedMessages = messages.map(message => ({
      ...message,
      date: message.date.seconds * 1000
    }));
    return { ...state, messages: updatedMessages, isLoading: false };
  }),  
  on(loadMessagesFailure, (state, { error }) => ({ ...state, error, isLoading: false })),
);
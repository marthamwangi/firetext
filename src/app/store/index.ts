import { ActionReducerMap } from "@ngrx/store";
import { MessagesState } from "./messages/messages.reducer";
import * as fromMessages from './messages/messages.reducer';


export interface AppState {
    messages: MessagesState;
}

export const reducers: ActionReducerMap<AppState> = {
    messages: fromMessages.messagesReducer,
};
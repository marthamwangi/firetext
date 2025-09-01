import { createAction, props } from "@ngrx/store";
import { Email } from "../../models/messages/email.model";

export const addMessageRequest = createAction(
    "[Messages] Add New Message",
    props<{message:Email}>()
  );

  export const addMessageSuccess = createAction(
    "[Messages] Add New Message Success",
    props<{message:Email, success:boolean}>()
  );

  export const addMessageFailure = createAction(
    "[Messages] Add Message Failure",
    props<{error:string}>()
    );

  export const loadMessagesRequest = createAction(
    "[Messages] Load Messages Request"
  );

  export const loadMessagesSuccess = createAction(
    "[Messages] Load Messages Success",
    props<{messages:Email[]}>()
  );

  export const loadMessagesFailure = createAction(
    "[Messages] Load Messages Failure",
    props<{error:string}>()
  );

  export const deleteAllMessagesRequest = createAction(
    "[Messages] Delete All Messages Request"
  );

  export const deleteAllMessagesSuccess = createAction(
    "[Messages] Delete All Messages Success"
  );

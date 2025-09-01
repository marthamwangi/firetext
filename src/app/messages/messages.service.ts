import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { query, orderBy } from 'firebase/firestore';
import { Email } from '../models/messages/email.model';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private firestore: Firestore = inject(Firestore);
  private messagesCollectionPath = `messages`;

  getMessages(): Observable<Email[]> {
    const messagesCollectionRef = collection(this.firestore, this.messagesCollectionPath);
    const messagesQuery = query(messagesCollectionRef, orderBy('date', 'desc'));
    return collectionData(messagesQuery, { idField: 'id' }).pipe(
      map(messages => messages as Email[])
    );
  }

  addMessage(message: Email): Promise<any> {
    const messagesCollectionRef = collection(this.firestore, this.messagesCollectionPath);
    return addDoc(messagesCollectionRef, {
      email: message.email,
      message: message.message,
      date: new Date(),
    });
  }
}

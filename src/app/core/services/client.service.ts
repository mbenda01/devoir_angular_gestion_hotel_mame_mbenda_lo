import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Client, ClientListe } from '../models/client.interface';
import { MOCK_CLIENTS } from '../mocks';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private clients: ClientListe = [...MOCK_CLIENTS];

  constructor() {

   }

  getAllClients(): Observable<ClientListe> {
    return of([...this.clients]).pipe(delay(300));
  }

  getClientById(id: number): Observable<Client | undefined> {
    const client = this.clients.find(c => c.id === id);
    return of(client).pipe(delay(200));
  }

  addClient(client: Omit<Client, 'id'>): Observable<Client> {
    const newId = Math.max(...this.clients.map(c => c.id), 0) + 1;
    const newClient: Client = { ...client, id: newId };
    this.clients.push(newClient);
    return of(newClient).pipe(delay(300));
  }

  isPhoneUnique(telephone: string, excludeId?: number): Observable<boolean> {
    const exists = this.clients.some(
      c => c.telephone === telephone && c.id !== excludeId
    );
    return of(!exists).pipe(delay(200));
  }
}

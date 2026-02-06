import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Chambre, ChambreListe } from '../models/chambre.interface';
import { MOCK_CHAMBRES } from '../mocks';

@Injectable({
  providedIn: 'root'
})
export class ChambreService {
  private chambres: ChambreListe = [...MOCK_CHAMBRES];

  constructor() {

  }

  getAllChambres(): Observable<ChambreListe> {
    return of([...this.chambres]).pipe(delay(300));
  }

  getChambreById(id: number): Observable<Chambre | undefined> {
    const chambre = this.chambres.find(ch => ch.id === id);
    return of(chambre).pipe(delay(200));
  }

  getChambreDisponibles(dateDebut: string, dateFin: string): Observable<ChambreListe> {
    return of([...this.chambres]).pipe(delay(400));
  }

  isCodeUnique(code: string, excludeId?: number): Observable<boolean> {
    const exists = this.chambres.some(
      ch => ch.code === code && ch.id !== excludeId
    );
    return of(!exists).pipe(delay(200));
  }

  isNumeroUnique(numero: string, excludeId?: number): Observable<boolean> {
    const exists = this.chambres.some(
      ch => ch.numero === numero && ch.id !== excludeId
    );
    return of(!exists).pipe(delay(200));
  }
}

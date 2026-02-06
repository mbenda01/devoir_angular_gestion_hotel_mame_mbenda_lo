import { Injectable } from '@angular/core';
import { Observable, of, delay, map } from 'rxjs';
import { DemandeReservation, DemandeReservationListe, StatutReservation } from '../models/demande-reservation.interface';
import { Pagination } from '../models/pagination.interface';
import { MOCK_DEMANDES_RESERVATIONS } from '../mocks';

export interface FiltreReservation {
  clientNom?: string;
  chambreNumero?: string;
  statut?: StatutReservation | '';
}

@Injectable({
  providedIn: 'root'
})
export class DemandeReservationService {
  private demandes: DemandeReservationListe = [...MOCK_DEMANDES_RESERVATIONS];

  constructor() { }

  getDemandesPaginees(
    page: number = 0,
    size: number = 5,
    filtres?: FiltreReservation
  ): Observable<Pagination<DemandeReservation>> {
    return of(this.demandes).pipe(
      delay(500),
      map(demandes => {
        let demandesFiltrees = [...demandes];

        if (filtres) {
          if (filtres.clientNom && filtres.clientNom.trim() !== '') {
            const searchTerm = filtres.clientNom.toLowerCase().trim();
            demandesFiltrees = demandesFiltrees.filter(d =>
              d.client.nom.toLowerCase().includes(searchTerm) ||
              d.client.prenom.toLowerCase().includes(searchTerm)
            );
          }

          if (filtres.chambreNumero && filtres.chambreNumero.trim() !== '') {
            const searchTerm = filtres.chambreNumero.toLowerCase().trim();
            demandesFiltrees = demandesFiltrees.filter(d =>
              d.chambre.numero.toLowerCase().includes(searchTerm) ||
              d.chambre.code.toLowerCase().includes(searchTerm)
            );
          }

          if (filtres.statut !== undefined && filtres.statut !== null && filtres.statut !== '') {
            demandesFiltrees = demandesFiltrees.filter(d =>
              d.statut === filtres.statut
            );
          }
        }

        const totalElements = demandesFiltrees.length;
        const totalPages = Math.ceil(totalElements / size);
        const startIndex = page * size;
        const endIndex = Math.min(startIndex + size, totalElements);
        const content = demandesFiltrees.slice(startIndex, endIndex);

        const pageArray: number[] = [];
        for (let i = 0; i < totalPages; i++) {
          pageArray.push(i);
        }

        return {
          content,
          totalPages,
          totalElements,
          pageArray,
          size,
          number: page,
          numberOfElements: content.length,
          first: page === 0,
          last: page === totalPages - 1
        };
      })
    );
  }

  getDemandeById(id: number): Observable<DemandeReservation | undefined> {
    const demande = this.demandes.find(d => d.id === id);
    return of(demande).pipe(delay(200));
  }

  addDemande(demande: Omit<DemandeReservation, 'id'>): Observable<DemandeReservation> {
    const newId = Math.max(...this.demandes.map(d => d.id), 0) + 1;
    const newDemande: DemandeReservation = {
      ...demande,
      id: newId,
      dateReservation: new Date().toISOString().split('T')[0]
    };
    this.demandes.unshift(newDemande);
    return of(newDemande).pipe(delay(300));
  }

  updateStatut(id: number, statut: StatutReservation): Observable<DemandeReservation | null> {
    const index = this.demandes.findIndex(d => d.id === id);
    if (index !== -1) {
      this.demandes[index] = { ...this.demandes[index], statut };
      return of(this.demandes[index]).pipe(delay(300));
    }
    return of(null).pipe(delay(300));
  }

  deleteDemande(id: number): Observable<boolean> {
    const index = this.demandes.findIndex(d => d.id === id);
    if (index !== -1) {
      this.demandes.splice(index, 1);
      return of(true).pipe(delay(300));
    }
    return of(false).pipe(delay(300));
  }
}

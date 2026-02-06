import { Client } from './client.interface';
import { Chambre } from './chambre.interface';

export type StatutReservation = 'En attente' | 'Confirmée' | 'Annulée';

export interface DemandeReservation {
  id: number;
  dateDebut: string;
  dateFin: string;
  dateReservation: string;
  client: Client;
  chambre: Chambre;
  statut: StatutReservation;
}

export type DemandeReservationListe = DemandeReservation[];

import { DemandeReservation } from '../models/demande-reservation.interface';
import { MOCK_CLIENTS } from './clients.mock';
import { MOCK_CHAMBRES } from './chambres.mock';

export const MOCK_DEMANDES_RESERVATIONS: DemandeReservation[] = [
  {
    id: 1,
    dateDebut: '2026-02-10',
    dateFin: '2026-02-15',
    dateReservation: '2026-02-05',
    client: MOCK_CLIENTS[0],
    chambre: MOCK_CHAMBRES[0],
    statut: 'Confirmée'
  },
  {
    id: 2,
    dateDebut: '2026-02-12',
    dateFin: '2026-02-18',
    dateReservation: '2026-02-06',
    client: MOCK_CLIENTS[1],
    chambre: MOCK_CHAMBRES[1],
    statut: 'En attente'
  },
  {
    id: 3,
    dateDebut: '2026-02-14',
    dateFin: '2026-02-20',
    dateReservation: '2026-02-07',
    client: MOCK_CLIENTS[2],
    chambre: MOCK_CHAMBRES[2],
    statut: 'Confirmée'
  },
  {
    id: 4,
    dateDebut: '2026-02-16',
    dateFin: '2026-02-22',
    dateReservation: '2026-02-08',
    client: MOCK_CLIENTS[3],
    chambre: MOCK_CHAMBRES[3],
    statut: 'Annulée'
  },
  {
    id: 5,
    dateDebut: '2026-02-18',
    dateFin: '2026-02-24',
    dateReservation: '2026-02-09',
    client: MOCK_CLIENTS[4],
    chambre: MOCK_CHAMBRES[4],
    statut: 'En attente'
  },
  {
    id: 6,
    dateDebut: '2026-02-20',
    dateFin: '2026-02-26',
    dateReservation: '2026-02-10',
    client: MOCK_CLIENTS[5],
    chambre: MOCK_CHAMBRES[5],
    statut: 'Confirmée'
  },
  {
    id: 7,
    dateDebut: '2026-02-22',
    dateFin: '2026-02-28',
    dateReservation: '2026-02-11',
    client: MOCK_CLIENTS[6],
    chambre: MOCK_CHAMBRES[6],
    statut: 'Confirmée'
  },
  {
    id: 8,
    dateDebut: '2026-02-24',
    dateFin: '2026-03-02',
    dateReservation: '2026-02-12',
    client: MOCK_CLIENTS[7],
    chambre: MOCK_CHAMBRES[7],
    statut: 'En attente'
  },
  {
    id: 9,
    dateDebut: '2026-02-26',
    dateFin: '2026-03-04',
    dateReservation: '2026-02-13',
    client: MOCK_CLIENTS[8],
    chambre: MOCK_CHAMBRES[8],
    statut: 'Confirmée'
  },
  {
    id: 10,
    dateDebut: '2026-02-28',
    dateFin: '2026-03-06',
    dateReservation: '2026-02-14',
    client: MOCK_CLIENTS[9],
    chambre: MOCK_CHAMBRES[9],
    statut: 'Annulée'
  },
  {
    id: 11,
    dateDebut: '2026-03-02',
    dateFin: '2026-03-08',
    dateReservation: '2026-02-15',
    client: MOCK_CLIENTS[0],
    chambre: MOCK_CHAMBRES[10],
    statut: 'En attente'
  },
  {
    id: 12,
    dateDebut: '2026-03-04',
    dateFin: '2026-03-10',
    dateReservation: '2026-02-16',
    client: MOCK_CLIENTS[1],
    chambre: MOCK_CHAMBRES[11],
    statut: 'Confirmée'
  },
  {
    id: 13,
    dateDebut: '2026-03-06',
    dateFin: '2026-03-12',
    dateReservation: '2026-02-17',
    client: MOCK_CLIENTS[2],
    chambre: MOCK_CHAMBRES[12],
    statut: 'Confirmée'
  },
  {
    id: 14,
    dateDebut: '2026-03-08',
    dateFin: '2026-03-14',
    dateReservation: '2026-02-18',
    client: MOCK_CLIENTS[3],
    chambre: MOCK_CHAMBRES[13],
    statut: 'En attente'
  },
  {
    id: 15,
    dateDebut: '2026-03-10',
    dateFin: '2026-03-16',
    dateReservation: '2026-02-19',
    client: MOCK_CLIENTS[4],
    chambre: MOCK_CHAMBRES[14],
    statut: 'Confirmée'
  },
  {
    id: 16,
    dateDebut: '2026-03-12',
    dateFin: '2026-03-18',
    dateReservation: '2026-02-20',
    client: MOCK_CLIENTS[5],
    chambre: MOCK_CHAMBRES[0],
    statut: 'Annulée'
  },
  {
    id: 17,
    dateDebut: '2026-03-14',
    dateFin: '2026-03-20',
    dateReservation: '2026-02-21',
    client: MOCK_CLIENTS[6],
    chambre: MOCK_CHAMBRES[1],
    statut: 'En attente'
  },
  {
    id: 18,
    dateDebut: '2026-03-16',
    dateFin: '2026-03-22',
    dateReservation: '2026-02-22',
    client: MOCK_CLIENTS[7],
    chambre: MOCK_CHAMBRES[2],
    statut: 'Confirmée'
  },
  {
    id: 19,
    dateDebut: '2026-03-18',
    dateFin: '2026-03-24',
    dateReservation: '2026-02-23',
    client: MOCK_CLIENTS[8],
    chambre: MOCK_CHAMBRES[3],
    statut: 'Confirmée'
  },
  {
    id: 20,
    dateDebut: '2026-03-20',
    dateFin: '2026-03-26',
    dateReservation: '2026-02-24',
    client: MOCK_CLIENTS[9],
    chambre: MOCK_CHAMBRES[4],
    statut: 'En attente'
  },
  {
    id: 21,
    dateDebut: '2026-03-22',
    dateFin: '2026-03-28',
    dateReservation: '2026-02-25',
    client: MOCK_CLIENTS[0],
    chambre: MOCK_CHAMBRES[5],
    statut: 'Confirmée'
  },
  {
    id: 22,
    dateDebut: '2026-03-24',
    dateFin: '2026-03-30',
    dateReservation: '2026-02-26',
    client: MOCK_CLIENTS[1],
    chambre: MOCK_CHAMBRES[6],
    statut: 'Annulée'
  },
  {
    id: 23,
    dateDebut: '2026-03-26',
    dateFin: '2026-04-01',
    dateReservation: '2026-02-27',
    client: MOCK_CLIENTS[2],
    chambre: MOCK_CHAMBRES[7],
    statut: 'En attente'
  },
  {
    id: 24,
    dateDebut: '2026-03-28',
    dateFin: '2026-04-03',
    dateReservation: '2026-02-28',
    client: MOCK_CLIENTS[3],
    chambre: MOCK_CHAMBRES[8],
    statut: 'Confirmée'
  },
  {
    id: 25,
    dateDebut: '2026-03-30',
    dateFin: '2026-04-05',
    dateReservation: '2026-03-01',
    client: MOCK_CLIENTS[4],
    chambre: MOCK_CHAMBRES[9],
    statut: 'Confirmée'
  }
];

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { DemandeReservationService, FiltreReservation } from '../../../core/services/demande-reservation.service';
import { DemandeReservation } from '../../../core/models/demande-reservation.interface';
import { Pagination } from '../../../core/models/pagination.interface';

import { FiltreComponent } from '../../components/filtre/filtre.component';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { DetailReservationModalComponent } from '../../components/detail-reservation-modal/detail-reservation-modal.component';

@Component({
  selector: 'app-liste-demandes',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FiltreComponent,
    PaginationComponent,
    DetailReservationModalComponent
  ],
  templateUrl: './liste-demandes.component.html',
  styleUrl: './liste-demandes.component.css'
})
export class ListeDemandesComponent implements OnInit, OnDestroy {
  pagination: Pagination<DemandeReservation> | null = null;
  currentPage: number = 0;
  pageSize: number = 5;
  filtres: FiltreReservation = {};
  isLoading: boolean = false;

  selectedReservation: DemandeReservation | null = null;
  showModal: boolean = false;

  private subscriptions = new Subscription();

  constructor(private demandeService: DemandeReservationService) {}

  ngOnInit(): void {
    this.chargerDemandes();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  chargerDemandes(): void {
    this.isLoading = true;
    const sub = this.demandeService.getDemandesPaginees(
      this.currentPage,
      this.pageSize,
      this.filtres
    ).subscribe({
      next: (data) => {
        this.pagination = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des demandes:', err);
        this.isLoading = false;
      }
    });
    this.subscriptions.add(sub);
  }

  onFiltreChange(filtres: FiltreReservation): void {
    this.filtres = filtres;
    this.currentPage = 0;
    this.chargerDemandes();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.chargerDemandes();
  }

  openDetails(reservation: DemandeReservation): void {
    this.selectedReservation = reservation;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedReservation = null;
  }

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'Confirmée':
        return 'badge bg-success';
      case 'En attente':
        return 'badge bg-warning text-dark';
      case 'Annulée':
        return 'badge bg-danger';
      default:
        return 'badge bg-secondary';
    }
  }

  getStatutIcon(statut: string): string {
    switch (statut) {
      case 'Confirmée':
        return 'bi-check-circle-fill';
      case 'En attente':
        return 'bi-clock-history';
      case 'Annulée':
        return 'bi-x-circle-fill';
      default:
        return 'bi-question-circle';
    }
  }
}

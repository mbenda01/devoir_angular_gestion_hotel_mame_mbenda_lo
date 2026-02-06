import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DemandeReservation } from '../../../core/models/demande-reservation.interface';

@Component({
  selector: 'app-detail-reservation-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail-reservation-modal.component.html',
  styleUrl: './detail-reservation-modal.component.css'
})
export class DetailReservationModalComponent {
  @Input() reservation: DemandeReservation | null = null;
  @Input() isVisible: boolean = false;
  @Output() close = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }

  getStatutClass(): string {
    if (!this.reservation) return '';

    switch (this.reservation.statut) {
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

  getStatutIcon(): string {
    if (!this.reservation) return '';

    switch (this.reservation.statut) {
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

  calculateNombreNuits(): number {
    if (!this.reservation) return 0;

    const debut = new Date(this.reservation.dateDebut);
    const fin = new Date(this.reservation.dateFin);
    const diffTime = Math.abs(fin.getTime() - debut.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
}

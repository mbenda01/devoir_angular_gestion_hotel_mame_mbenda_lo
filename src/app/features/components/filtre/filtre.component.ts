import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FiltreReservation } from '../../../core/services/demande-reservation.service';
import { StatutReservation } from '../../../core/models/demande-reservation.interface';

@Component({
  selector: 'app-filtre',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filtre.component.html',
  styleUrl: './filtre.component.css'
})
export class FiltreComponent {
  @Output() filtreChange = new EventEmitter<FiltreReservation>();

  filtres: FiltreReservation = {
    clientNom: '',
    chambreNumero: '',
    statut: ''
  };

  statutOptions: (StatutReservation | '')[] = ['', 'En attente', 'Confirmée', 'Annulée'];

  onFiltreChange(): void {
    this.filtreChange.emit({ ...this.filtres });
  }

  resetFiltres(): void {
    this.filtres = {
      clientNom: '',
      chambreNumero: '',
      statut: ''
    };
    this.onFiltreChange();
  }
}

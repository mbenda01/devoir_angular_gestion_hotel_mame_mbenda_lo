import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { DemandeReservationService } from '../../../core/services/demande-reservation.service';
import { ChambreService } from '../../../core/services/chambre.service';
import { ClientService } from '../../../core/services/client.service';

import { Client } from '../../../core/models/client.interface';
import { Chambre } from '../../../core/models/chambre.interface';
import { DemandeReservation } from '../../../core/models/demande-reservation.interface';

@Component({
  selector: 'app-add-demande',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-demande.component.html',
  styleUrl: './add-demande.component.css'
})
export class AddDemandeComponent implements OnInit, OnDestroy {
  clients: Client[] = [];
  chambres: Chambre[] = [];

  nouvelleReservation = {
    clientId: 0,
    chambreId: 0,
    dateDebut: '',
    dateFin: ''
  };

  nouveauClient = {
    nom: '',
    prenom: '',
    telephone: ''
  };

  showNewClientForm: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  private subscriptions = new Subscription();

  constructor(
    private demandeService: DemandeReservationService,
    private chambreService: ChambreService,
    private clientService: ClientService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.chargerClients();
    this.chargerChambres();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  chargerClients(): void {
    const sub = this.clientService.getAllClients().subscribe({
      next: (clients) => {
        this.clients = clients;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des clients:', err);
      }
    });
    this.subscriptions.add(sub);
  }

  chargerChambres(): void {
    const sub = this.chambreService.getAllChambres().subscribe({
      next: (chambres) => {
        this.chambres = chambres;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des chambres:', err);
      }
    });
    this.subscriptions.add(sub);
  }

  toggleNewClientForm(): void {
    this.showNewClientForm = !this.showNewClientForm;
    if (!this.showNewClientForm) {
      this.resetNewClientForm();
    }
  }

  resetNewClientForm(): void {
    this.nouveauClient = {
      nom: '',
      prenom: '',
      telephone: ''
    };
  }

  onSubmitNewClient(form: NgForm): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const sub = this.clientService.isPhoneUnique(this.nouveauClient.telephone).subscribe({
      next: (isUnique) => {
        if (!isUnique) {
          this.errorMessage = 'Ce numéro de téléphone est déjà utilisé.';
          this.isLoading = false;
          return;
        }

        this.clientService.addClient(this.nouveauClient).subscribe({
          next: (client) => {
            this.clients.push(client);
            this.nouvelleReservation.clientId = client.id;
            this.successMessage = 'Client créé avec succès!';
            this.showNewClientForm = false;
            this.resetNewClientForm();
            this.isLoading = false;
            setTimeout(() => this.successMessage = '', 3000);
          },
          error: (err) => {
            this.errorMessage = 'Erreur lors de la création du client.';
            this.isLoading = false;
          }
        });
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la vérification du téléphone.';
        this.isLoading = false;
      }
    });
    this.subscriptions.add(sub);
  }

  onSubmitReservation(form: NgForm): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    const dateDebut = new Date(this.nouvelleReservation.dateDebut);
    const dateFin = new Date(this.nouvelleReservation.dateFin);
    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);

    if (dateDebut < aujourdhui) {
      this.errorMessage = 'La date de début ne peut pas être dans le passé.';
      return;
    }

    if (dateFin <= dateDebut) {
      this.errorMessage = 'La date de fin doit être postérieure à la date de début.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const client = this.clients.find(c => c.id === this.nouvelleReservation.clientId);
    const chambre = this.chambres.find(ch => ch.id === this.nouvelleReservation.chambreId);

    if (!client || !chambre) {
      this.errorMessage = 'Client ou chambre invalide.';
      this.isLoading = false;
      return;
    }

    const nouvelleDemande: Omit<DemandeReservation, 'id'> = {
      dateDebut: this.nouvelleReservation.dateDebut,
      dateFin: this.nouvelleReservation.dateFin,
      dateReservation: new Date().toISOString().split('T')[0],
      client: client,
      chambre: chambre,
      statut: 'En attente'
    };

    const sub = this.demandeService.addDemande(nouvelleDemande).subscribe({
      next: (demande) => {
        this.successMessage = 'Réservation créée avec succès!';
        this.isLoading = false;
        setTimeout(() => {
          this.router.navigate(['/reservations']);
        }, 1500);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la création de la réservation.';
        this.isLoading = false;
      }
    });
    this.subscriptions.add(sub);
  }

  getMinDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  getMinDateFin(): string {
    if (this.nouvelleReservation.dateDebut) {
      const dateDebut = new Date(this.nouvelleReservation.dateDebut);
      dateDebut.setDate(dateDebut.getDate() + 1);
      return dateDebut.toISOString().split('T')[0];
    }
    return this.getMinDate();
  }
}

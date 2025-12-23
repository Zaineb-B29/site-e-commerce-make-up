import { Component } from '@angular/core';
import { Contact } from '../Entities/Contact.Entities';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-liste-contact',
  templateUrl: './liste-contact.component.html',
  styleUrls: ['./liste-contact.component.css']
})
export class ListeContactComponent {
  listeContact: Contact[] = []; 

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.service.getContact().subscribe(contact => {
      this.listeContact = contact;
    });
  }

  DeleteContact(contact: Contact): void {
    if (confirm(`Voulez-vous supprimer ce message de l'admin avec l'ID ${contact.id} ?`)) {
      this.service.deleteContact(contact.id).subscribe({
        next: () => {
          // Directly update the list by removing the deleted contact
          this.listeContact = this.listeContact.filter(c => c.id !== contact.id);
        },
        error: (err: any) => {
          console.error("Erreur lors de la suppression du contact :", err);
          alert('Une erreur est survenue lors de la suppression du contact.');
        }
      });
    }
  }  
  
}

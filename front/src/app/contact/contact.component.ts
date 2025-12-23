import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Contact } from '../Entities/Contact.Entites';

@Component({
  selector: 'app-ajouter-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  messageCommande = "";
  contactForm: FormGroup;

  constructor(private services: CrudService, private router: Router, private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      tlf: ['', [Validators.required]],
      sujet: ['', [Validators.required]],
      msg: ['', [Validators.required]]
    });
  }

  get nom() { return this.contactForm.get('nom'); }
  get email() { return this.contactForm.get('email'); }
  get tlf() { return this.contactForm.get('tlf'); }
  get sujet() { return this.contactForm.get('sujet'); }
  get msg() { return this.contactForm.get('msg'); }

  addNewContact() {
    let data = this.contactForm.value;

    if (!data.nom || !data.email || !data.tlf || !data.sujet || !data.msg) {
      this.messageCommande = `<div class="alert alert-danger" role="alert">
        Veuillez remplir tous les champs.
      </div>`;
      return;
    }

    let contact: Contact = {
      id: undefined, 
      nom: data.nom.trim(),
      email: data.email.trim(),
      tlf: data.tlf.trim(),
      sujet: data.sujet.trim(),
      msg: data.msg.trim()
    };

    this.services.addContact(contact).subscribe(
      () => {
        this.messageCommande = `<div class="alert alert-success" role="alert">
          Contact ajouté avec succès.
        </div>`;

        this.contactForm.reset();

        setTimeout(() => {
          this.messageCommande = "";
          this.router.navigate(['/home']);
        }, 2000);
      },
      () => {
        this.messageCommande = `<div class="alert alert-warning" role="alert">
          Erreur lors de l'ajout du contact.
        </div>`;
      }
    );
  }

  ngOnInit(): void {}
}

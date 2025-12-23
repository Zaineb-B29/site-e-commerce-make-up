import { Component } from '@angular/core';
import { Client } from '../Entities/Client.Entities';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ajouter-client',
  templateUrl:'./register.component.html',
  styleUrls: ['./register.component.css']
})
export class AjouterClientComponent {
  messageCommande = "";
  clientForm: FormGroup;

  constructor(private services: CrudService, private router: Router, private fb: FormBuilder) {
    let formControls = {
      nom: new FormControl('', [Validators.required, Validators.minLength(4)]),
      prenom: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      mp: new FormControl('', [Validators.required]),
      tlf: new FormControl('', [Validators.required, Validators.pattern("^[0-9]{8,15}$")]),
      adresse: new FormControl('', [Validators.required])
    };
    
    this.clientForm = this.fb.group(formControls);
  }

  get nom() { return this.clientForm.get('nom'); }
  get prenom() { return this.clientForm.get('prenom'); }
  get email() { return this.clientForm.get('email'); }
  get mp() { return this.clientForm.get('mp'); }
  get tlf() { return this.clientForm.get('tlf'); }
  get adresse() { return this.clientForm.get('adresse'); }
  
  addNewClient() {
    let formData = this.clientForm.value;
    console.log(formData);
    
    let client = new Client(
      undefined,
      formData.nom,
      formData.prenom,
      formData.email,
      formData.mp,
      formData.tlf,
      formData.adresse
    );
    
    console.log(client);
    
    if (Object.values(formData).some(value => !value)) {
      this.messageCommande = `<div class="alert alert-danger" role="alert">Remplir tous les champs</div>`;
    } else {
      this.services.addClient(client).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">Ajouté avec succès</div>`;
          this.router.navigate(['/']).then(() => window.location.reload());
        },
        err => {
          this.messageCommande = `<div class="alert alert-warning" role="alert">EMAIL EXISTE déjà!!!!</div>`;
        }
      );
      
      setTimeout(() => {
        this.messageCommande = "";
      }, 3000);
    }
  }

  ngOnInit(): void {}
}

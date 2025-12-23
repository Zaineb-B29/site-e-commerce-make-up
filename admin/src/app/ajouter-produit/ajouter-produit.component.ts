import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Produit } from '../Entities/Produit.Entities';


@Component({
  selector: 'app-ajouter-produit',
  templateUrl: './ajouter-produit.component.html',
  styleUrls: ['./ajouter-produit.component.css']
})
export class AjouterProduitComponent {
  userFile:any
  messageCommande = '';
  produitForm: FormGroup;
  imgURL: any;
  imagePath: any;
  message: any;

  constructor(private services: CrudService, private router: Router, private fb: FormBuilder) {
    const formControls = {
      image: new FormControl('', [Validators.required]),
      nom: new FormControl('', [Validators.required, Validators.minLength(3)]),
      categorie: new FormControl('', [Validators.required]),
      couleur: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required, Validators.minLength(10)]),
      marque: new FormControl('', [Validators.required]),
      prix: new FormControl('', [Validators.required, Validators.min(0)]),
      quantite: new FormControl('', [Validators.required, Validators.min(1)])
    };

    this.produitForm = this.fb.group(formControls);
  }

  get image() { return this.produitForm.get('image'); }
  get nom() { return this.produitForm.get('nom'); }
  get categorie() { return this.produitForm.get('categorie'); }
  get couleur() { return this.produitForm.get('couleur'); }
  get description() { return this.produitForm.get('description'); }
  get marque() { return this.produitForm.get('marque'); }
  get prix() { return this.produitForm.get('prix'); }
  get quantite() { return this.produitForm.get('quantite'); }

  addNewProduit() {
    const data = this.produitForm.value;
    console.log(data);
    const produit = new Produit(
      undefined,
      this.imgURL,
      data.categorie,
      data.couleur,
      data.description,
      data.marque,
      data.nom,
      data.prix,
      data.quantite
    );
    console.log(produit);

    if (
      !data.image||
      !data.nom ||
      !data.categorie ||
      !data.couleur ||
      !data.description ||
      !data.marque ||
      !data.prix ||
      !data.quantite
    ) {
      this.messageCommande = `<div class="alert alert-danger" role="alert">
        Veuillez remplir tous les champs obligatoires.
      </div>`;
    } else {
      this.services.addProduit(produit).subscribe(
        res => {
          console.log(res);
          this.messageCommande = `<div class="alert alert-success" role="alert">
            Produit ajouté avec succès !
          </div>`;
          this.router.navigate(['/liste-produit']).then(() => {
            window.location.reload();
          });
        },
        err => {
          console.log(err);
          this.messageCommande = `<div class="alert alert-warning" role="alert">
            Une erreur est survenue. Veuillez réessayer.
          </div>`;
        }
      );

      setTimeout(() => {
        this.messageCommande = '';
      }, 3000);
    }
  }
  ngOnInit(): void {}

  onSelectFile(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.userFile = file;
  

      var mimeType = event.target.files[0].type;
      if (mimeType.match(/image\/*/) == null) {
        this.message = 'Only images are supported.';
        return;
      }

      var reader = new FileReader();

      this.imagePath = file;
      reader.readAsDataURL(file);
      reader.onload = (_event) => {
        this.imgURL = reader.result;
      }
    }
  }
}

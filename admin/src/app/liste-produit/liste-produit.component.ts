import { Component } from '@angular/core';
import { Produit } from '../Entities/Produit.Entities';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-liste-produit',
  templateUrl: './liste-produit.component.html',
  styleUrls: ['./liste-produit.component.css']
})
export class ListeProduitComponent {
  listeProduit: Produit[];
  produit: any;
  constructor(private service: CrudService) {}
  ngOnInit(): void {
    this.service.getProduit().subscribe(produit => {
      this.listeProduit = produit;
    });
  }
}


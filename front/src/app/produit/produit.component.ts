import { Component } from '@angular/core';
import { Produit } from '../Entities/Produit.Entities';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-produit',
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent {
  messageCommande="";
  listeProduit: Produit[];
  produit: any;
  constructor(private service: CrudService,private router: Router) {}
  ngOnInit(): void {
    this.IsloggedIn = this.service.isLoggedIn();
    this.service.getProduit().subscribe(produit => {
      this.listeProduit = produit;
    });
  }

  reserver(event:any)
  {
    this.messageCommande=`<div class="alert alert-primary" role="alert">
    Veuillez patienter ...
  </div>`
    console.log(event)
    let rq:any={}
    rq.idClient=this.service.getUserInfo()?.id
    rq.idProduit=event.id
   
    console.log(rq,"what we senddddd")
    this.service.reserverFromApi(rq).subscribe((data:any)=>{
      this.router.navigate(['mesreservations']).then(()=>{
        window.location.reload()
      })
    
      this.messageCommande=`<div class="alert alert-success" role="alert">
    Réservé avec succès
  </div>`
    }, err=>{
      this.messageCommande=`<div class="alert alert-warning" role="alert">
     Erreur, Veuillez réssayer !! 
    </div>`

    })
    setTimeout(() => {
      this.messageCommande=""
    }, 3000);
  }
  IsloggedIn:boolean

  logout(){
    console.log("logout");
    localStorage.clear()
    this.router.navigate(['/']).then(() => {
      window.location.reload()
    })
    
  }
}
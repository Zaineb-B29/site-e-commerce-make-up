import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  totalAdmins:number=0;
  totalProduits: number=0;
  totalClients: number=0;
  totalContacts: number=0;
  totalReservations: number=0;

  constructor(
    private service:CrudService,
  ) { 
    
  }
  ngOnInit(): void {
    this.service.getAdmin().subscribe(admin =>{
      this.totalAdmins=admin.length})
    this.service.getProduit().subscribe(produit =>{
      this.totalProduits=produit.length})  
    this.service.getClient().subscribe(client =>{
      this.totalClients=client.length})  
    this.service.getContact().subscribe(contact =>{
      this.totalContacts=contact.length})  
    this.service.getReservation().subscribe(reservation =>{
      this.totalReservations=reservation.length})  
  }
}

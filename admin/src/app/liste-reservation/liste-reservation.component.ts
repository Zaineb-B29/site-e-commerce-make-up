import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Reservation } from '../Entities/Reservation.Entities';

@Component({
  selector: 'app-liste-reservation',
  templateUrl: './liste-reservation.component.html',
  styleUrls: ['./liste-reservation.component.css']
})
export class ListeReservationComponent {
listeReservation:any[]
  constructor(private service:CrudService,private router:Router){}
  ngOnInit(): void {
    this.service.getReservation().subscribe((data:any)=>{
      console.log(data)
      this.listeReservation=data;
    })
  }
}

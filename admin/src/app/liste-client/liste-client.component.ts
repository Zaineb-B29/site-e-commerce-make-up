import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Client } from '../Entities/Client.Entities';

@Component({
  selector: 'app-liste-client',
  templateUrl: './liste-client.component.html',
  styleUrls: ['./liste-client.component.css']
})
export class ListeClientComponent {
  listeClient: Client[] = [];
  constructor(private service: CrudService) {}
  ngOnInit(): void {
    this.service.getClient().subscribe(client => {
      this.listeClient = client;
    });
  }
}

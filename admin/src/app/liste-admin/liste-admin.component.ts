import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Admin } from '../Entities/Admin.Entities';

@Component({
  selector: 'app-liste-admin',
  templateUrl: './liste-admin.component.html',
  styleUrls: ['./liste-admin.component.css']
})
export class ListeAdminComponent {
  listeAdmin: Admin[];
  role: string ;

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.service.getAdmin().subscribe(admin => {
      this.listeAdmin = admin;
      this.role=localStorage.getItem("role")as string;
    });
  }

  DeleteAdmin(admin: Admin): void {
      if (confirm("Voulez-vous supprimer cet admin avec l'ID " + admin.id + "?")) {
        this.service.onDeleteAdmin(admin.id).subscribe(() => {
          this.router.navigate(['/liste-admin']).then(() => {
            window.location.reload();
          });
        });
      }
  }
}

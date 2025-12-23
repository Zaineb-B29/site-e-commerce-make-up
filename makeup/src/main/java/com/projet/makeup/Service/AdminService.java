package com.projet.makeup.Service;

import com.projet.makeup.Entites.Admin;

import java.util.List;
import java.util.Optional;

public interface AdminService {
    Admin ajouterAdmin(Admin admin);
    Admin modifierAdmin(Admin admin);
    void supprimerAdmin(Long id);
    List<Admin> afficherAdmin();
    Optional<Admin> afficherAdminById(Long id);
}
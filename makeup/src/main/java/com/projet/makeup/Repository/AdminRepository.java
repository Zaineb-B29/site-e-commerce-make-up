package com.projet.makeup.Repository;

import com.projet.makeup.Entites.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin,Long> {

    Admin findAdminByEmail(String email);

    boolean existsByEmail(String email);
}

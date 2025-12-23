package com.projet.makeup.Repository;

import com.projet.makeup.Entites.Client;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client,Long> {

    Client findClientByEmail(String email);

    Client findByEmail(String email);
}

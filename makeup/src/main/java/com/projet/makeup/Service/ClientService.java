package com.projet.makeup.Service;

import com.projet.makeup.Entites.Client;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Optional;

public interface ClientService {
    ResponseEntity<Object> ajouterClient(Client client);
    ResponseEntity<?> ConfirmeEmail(String confirmationToken);
    List<Client> afficherClient();
    Optional<Client> afficherClientById(Long id);
}

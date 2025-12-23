package com.projet.makeup.Service;

import com.projet.makeup.Entites.Contact;

import java.util.List;

public interface ContactService {
    Contact ajouterContact(Contact contact);
    List<Contact> afficherContact();
    void supprimerContact(Long id);
}

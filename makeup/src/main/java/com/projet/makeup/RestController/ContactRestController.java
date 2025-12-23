package com.projet.makeup.RestController;

import com.projet.makeup.Entites.Contact;
import com.projet.makeup.Service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

@RequestMapping(value = "/contact")
public class ContactRestController {
    @Autowired
    private ContactService contactService;

    @PostMapping
    public Contact ajouterContact(@RequestBody Contact contact) {
        return contactService.ajouterContact(contact);

    }

    @RequestMapping(method = RequestMethod.GET)
    public List<Contact> afficherContact(){
        return contactService.afficherContact();
    }
    
    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE )
    public void SupprimerContact(@PathVariable("id") Long id){
        contactService.supprimerContact(id);

    }
}
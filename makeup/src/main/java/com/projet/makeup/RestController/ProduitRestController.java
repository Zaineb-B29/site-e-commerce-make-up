package com.projet.makeup.RestController;

import com.projet.makeup.Entites.Produit;
import com.projet.makeup.Service.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
@RequestMapping(value = "/produit")
public class ProduitRestController {

    @Autowired
    ProduitService produitService;

    @RequestMapping(method = RequestMethod.POST)
    public ResponseEntity<?> AjouterProduit(@RequestBody Produit produit) {
        Produit savedProduit = produitService.ajouterProduit(produit);
        return new ResponseEntity<>(savedProduit, HttpStatus.CREATED);
    }

    @RequestMapping(method = RequestMethod.GET)
    public ResponseEntity<List<Produit>> afficherProduits() {
        List<Produit> produits = produitService.afficherProduit();
        return new ResponseEntity<>(produits, HttpStatus.OK);
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.GET)
    public ResponseEntity<?> getProduitById(@PathVariable("id") Long id) {
        Optional<Produit> produit = produitService.GetProduitById(id);
        if (produit.isPresent()) {
            return new ResponseEntity<>(produit.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Produit not found", HttpStatus.NOT_FOUND);
        }
    }



}

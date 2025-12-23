package com.projet.makeup.Service;

import com.projet.makeup.Entites.Produit;

import java.util.List;
import java.util.Optional;

public interface ProduitService {
    Produit ajouterProduit(Produit produit);
    List<Produit> afficherProduit();
    Optional<Produit> GetProduitById(Long id);
}

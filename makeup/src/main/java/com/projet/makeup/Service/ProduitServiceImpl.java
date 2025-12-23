package com.projet.makeup.Service;

import com.projet.makeup.Entites.Produit;
import com.projet.makeup.Repository.ProduitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProduitServiceImpl implements ProduitService {

    @Autowired
    private ProduitRepository produitRepository;

    @Override
    public Produit ajouterProduit(Produit produit) {
        return produitRepository.save(produit);
    }

    @Override
    public List<Produit> afficherProduit() {
        return produitRepository.findAll();
    }

    @Override
    public Optional<Produit> GetProduitById(Long id) {
        return produitRepository.findById(id);
    }


}

package com.projet.makeup.Repository;

import com.projet.makeup.Entites.Produit;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProduitRepository extends JpaRepository<Produit,Long> {
}

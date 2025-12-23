package com.projet.makeup.Service;

import com.projet.makeup.Entites.Client;
import com.projet.makeup.Entites.Produit;
import com.projet.makeup.Entites.Reservation;
import com.projet.makeup.Entites.ReservationRq;
import com.projet.makeup.Repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service

public class ReservationServiceImpl implements ReservationService{
    @Autowired
    ProduitService produitService;
    @Autowired
    ClientService clientService;
    @Autowired
    ReservationRepository reservationRepository;

    @Override
    public Reservation ajouterReservation(ReservationRq reservationRq) {
        Optional<Produit> produit = produitService.GetProduitById(reservationRq.getIdProduit());
        Optional<Client> client = clientService.afficherClientById(reservationRq.getIdClient());

        if (produit.isPresent() && client.isPresent()) {
            Reservation reservation = new Reservation();
            reservation.setProduit(produit.get());
            reservation.setClient(client.get());
            return reservationRepository.save(reservation);
        }
        else
        {
            return null;
        }
    }
    @Override
    public List<Reservation> listeReservation() {
        return reservationRepository.findAll();
    }

    @Override
    public List<Reservation> GetProduitByClient(Long id) {

        return reservationRepository.findByClientId(id);
    }
    @Override
    public Optional<Reservation> getReservationById(Long id) {
        return reservationRepository.findById(id);
    }

}

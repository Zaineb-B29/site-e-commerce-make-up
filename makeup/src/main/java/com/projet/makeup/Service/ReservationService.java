package com.projet.makeup.Service;

import com.projet.makeup.Entites.Reservation;
import com.projet.makeup.Entites.ReservationRq;

import java.util.List;
import java.util.Optional;

public interface ReservationService {
    Reservation ajouterReservation(ReservationRq reservationRq);
    List<Reservation> listeReservation();
    List<Reservation> GetProduitByClient(Long id);
    Optional<Reservation> getReservationById(Long id);
}

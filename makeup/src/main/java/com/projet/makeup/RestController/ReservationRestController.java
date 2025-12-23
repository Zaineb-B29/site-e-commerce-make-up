package com.projet.makeup.RestController;

import com.projet.makeup.Entites.Reservation;
import com.projet.makeup.Entites.ReservationRq;
import com.projet.makeup.Service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
@RequestMapping(value = "/reservation")
public class ReservationRestController {

    @Autowired
    ReservationService reservationService;

    // Add a new reservation
    @RequestMapping(method = RequestMethod.POST)
    public Reservation ajouterReservation(@RequestBody ReservationRq reservationRq) {
        return reservationService.ajouterReservation(reservationRq);
    }

    // Get all reservations
    @RequestMapping(method = RequestMethod.GET)
    public List<Reservation> afficherReservations() {
        return reservationService.listeReservation();
    }

    // Get a reservation by its ID
    @RequestMapping(value = "/{id}", method = RequestMethod.GET)
    public Optional<Reservation> getReservationById(@PathVariable("id") Long id) {
        return reservationService.getReservationById(id);
    }

    // Get reservations by client ID
    @RequestMapping(value = "/get-all-by-id-Client/{id}", method = RequestMethod.GET)
    public List<Reservation> listReservationByClient(@PathVariable("id") Long id) {
        return reservationService.GetProduitByClient(id);
    }

}
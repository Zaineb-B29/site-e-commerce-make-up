package com.projet.makeup.Repository;

import com.projet.makeup.Entites.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation,Long> {
    List<Reservation> findByClientId(Long id);
}

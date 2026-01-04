package com.clothes.repository;

import com.clothes.model.Order;
import com.clothes.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUser(User user);

    List<Order> findByStatus(String status);

    List<Order> findByOrderDateBetween(LocalDateTime start, LocalDateTime end);

}

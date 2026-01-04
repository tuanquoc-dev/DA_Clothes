package com.clothes.service;

import com.clothes.model.Order;
import com.clothes.model.User;

import java.time.LocalDate;
import java.util.List;

public interface OrderService extends IGenerateService<Order> {

    List<Order> findByUser(User user);

    List<Order> findByDate(LocalDate date);

    List<Order> findByStatus(String status);
}


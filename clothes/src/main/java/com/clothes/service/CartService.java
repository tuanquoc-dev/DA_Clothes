package com.clothes.service;

import com.clothes.model.Cart;
import com.clothes.model.Order;
import com.clothes.model.User;

public interface CartService extends IGenerateService<Cart> {

    Cart getMyCart(User user);

    Cart addItem(User user, Long productId, int quantity);

    Order checkout(Long userId);
}

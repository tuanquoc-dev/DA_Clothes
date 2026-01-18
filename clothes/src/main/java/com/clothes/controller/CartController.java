package com.clothes.controller;

import com.clothes.dto.AddCartItemRequest;
import com.clothes.model.Cart;
import com.clothes.model.Order;
import com.clothes.model.User;
import com.clothes.repository.UserRepository;
import com.clothes.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/carts")
@CrossOrigin("*")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private UserRepository userRepository;

    // ================= GET MY CART =================
    @GetMapping("/me")
    public ResponseEntity<Cart> getMyCart(Authentication authentication) {

        String username = authentication.getName();

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartService.getMyCart(user);

        return ResponseEntity.ok(cart);
    }

    // ================= ADD ITEM TO CART =================
    @PostMapping("/items")
    public ResponseEntity<Cart> addItem(
            Authentication authentication,
            @RequestBody AddCartItemRequest request
    ) {

        String username = authentication.getName();

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartService.addItem(
                user,
                request.getProductId(),
                request.getQuantity()
        );

        return ResponseEntity.ok(cart);
    }

    // ================= CHECKOUT =================
    @PostMapping("/checkout")
    public ResponseEntity<Order> checkout(Authentication authentication) {

        String username = authentication.getName();

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = cartService.checkout(user.getId());

        return ResponseEntity.ok(order);
    }
}

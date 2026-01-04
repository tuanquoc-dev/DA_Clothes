package com.clothes.controller;

import com.clothes.model.Order;
import com.clothes.model.User;
import com.clothes.service.OrderService;
import com.clothes.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Optional;

@RestController
@RequestMapping("orders")
@CrossOrigin("*")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @Autowired
    private UserService userService;

    @PostMapping("")
    public ResponseEntity<String> create(@RequestBody Order order) {
        orderService.save(order);
        ResponseEntity<String> res = new ResponseEntity<>("Add successfully", HttpStatus.OK);
        return res;
    }

    @GetMapping("")
    public ResponseEntity<Iterable<Order>> findAll() {
        return ResponseEntity.ok(orderService.findAll());
    }

    @GetMapping("{id}")
    public ResponseEntity<Order> getOne(@PathVariable(name = "id") Long id){
        Optional<Order> order = orderService.findById(id);
        ResponseEntity<Order> res = new ResponseEntity<>(order.get(), HttpStatus.OK);
        return res;
    }

    @PutMapping("{id}")
    public ResponseEntity<String> update(@PathVariable(name = "id") Long id, @RequestBody Order order) {
        order.setId(id);
        orderService.save(order);
        ResponseEntity<String> res = new ResponseEntity<>("Update successfully", HttpStatus.OK);
        return res;
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> delete(@PathVariable(name = "id") Long id){
        orderService.remove(id);
        ResponseEntity<String> res = new ResponseEntity<>("Delete successfully", HttpStatus.OK);
        return res;
    }

    @GetMapping("/search/status")
    public ResponseEntity<?> findByStatus(@RequestParam String status) {
        return ResponseEntity.ok(orderService.findByStatus(status));
    }

    @GetMapping("/search/user/{userId}")
    public ResponseEntity<?> findByUser(@PathVariable Long userId) {
        Optional<User> user = userService.findById(userId);

        if (user.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("User not found");
        }

        return ResponseEntity.ok(orderService.findByUser(user.get()));
    }


     @GetMapping("/search/date")
    public ResponseEntity<?> findByDate(@RequestParam String date) {
        try {
            LocalDate localDate = LocalDate.parse(date);
            return ResponseEntity.ok(orderService.findByDate(localDate));
        } catch (Exception e) {
            return ResponseEntity
                    .badRequest()
                    .body("Invalid date format. Required: yyyy-MM-dd");
        }
    }

}

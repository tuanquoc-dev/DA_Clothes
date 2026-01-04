package com.clothes.controller;

import com.clothes.dto.OrderDetailResponse;
import com.clothes.model.Order;
import com.clothes.model.OrderDetail;
import com.clothes.service.OrderDetailService;
import com.clothes.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("orderDetails")
@CrossOrigin("*")
public class OrderDetailController {
    @Autowired
    private OrderDetailService orderDetailService;


    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<?> create(@RequestBody OrderDetail orderDetail) {
        orderDetailService.save(orderDetail);
        return ResponseEntity.ok("Add successfully");
    }

    @GetMapping
    public ResponseEntity<?> findAll() {
        return ResponseEntity.ok(orderDetailService.findAll());
    }


    @GetMapping("{id}")
    public ResponseEntity<?> getOne(@PathVariable Long id) {
        return orderService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestBody Order order
    ) {
        order.setId(id);
        orderService.save(order);
        return ResponseEntity.ok("Update successfully");
    }

    @DeleteMapping("{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        orderService.remove(id);
        return ResponseEntity.ok("Delete successfully");
    }

    @GetMapping("/orders/{orderId}")
    public ResponseEntity<?> getOrderDetails(@PathVariable Long orderId) {

        List<OrderDetailResponse> details =
                orderDetailService.getDetailByOrderId(orderId);

        if (details.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("No order details found");
        }

        return ResponseEntity.ok(details);
    }


}

package com.clothes.dto;

import java.time.LocalDateTime;

public class OrderDetailResponse {

    private String productName;
    private Integer quantity;
    private Double price;
    private LocalDateTime orderDate;

    public OrderDetailResponse(
            String productName,
            Integer quantity,
            Double price,
            LocalDateTime orderDate) {
        this.productName = productName;
        this.quantity = quantity;
        this.price = price;
        this.orderDate = orderDate;
    }


    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public LocalDateTime getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(LocalDateTime orderDate) {
        this.orderDate = orderDate;
    }
}

package com.clothes.service;

import com.clothes.model.Category;
import com.clothes.model.Product;

import java.util.List;

public interface ProductService extends IGenerateService<Product> {

    List<Product> findByNameContainingIgnoreCase(String name);

    List<Product> findByCategory(Category category);

    List<Product> findByPriceBetween(Double minPrice, Double maxPrice);
}

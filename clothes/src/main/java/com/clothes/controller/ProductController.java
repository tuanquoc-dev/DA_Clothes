package com.clothes.controller;

import com.clothes.model.Category;
import com.clothes.model.Product;
import com.clothes.service.CategoryService;
import com.clothes.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("products")
@CrossOrigin("*")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private CategoryService categoryService;

    @PostMapping("")
    public ResponseEntity<String> create(@RequestBody Product product) {
        productService.save(product);
        ResponseEntity<String> res = new ResponseEntity<>("Add successfully", HttpStatus.OK);
        return res;
    }

    @GetMapping("")
    public ResponseEntity<Iterable<Product>> findAll() {
        return ResponseEntity.ok(productService.findAll());
    }

    @GetMapping("{id}")
    public ResponseEntity<Product> getOne(@PathVariable(name = "id") Long id) {
        Optional<Product> product = productService.findById(id);
        ResponseEntity<Product> res = new ResponseEntity<>(product.get(), HttpStatus.OK);
        return res;
    }

    @PutMapping("{id}")
    public ResponseEntity<String> update(@PathVariable(name = "id") Long id, @RequestBody Product product) {
        product.setId(id);
        productService.save(product);
        ResponseEntity<String> res = new ResponseEntity<>("Update successfully", HttpStatus.OK);
        return res;
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> delete(@PathVariable(name = "id") Long id) {
        productService.remove(id);
        ResponseEntity<String> res = new ResponseEntity<>("Delete successfully", HttpStatus.OK);
        return res;
    }


    @GetMapping("/search/name")
    public ResponseEntity<List<Product>> findByName(@RequestParam String name) {
        return ResponseEntity.ok(productService.findByNameContainingIgnoreCase(name));
    }

    @GetMapping("/search/category/{categoryId}")
    public ResponseEntity<List<Product>> findByCategory(@PathVariable Long categoryId) {
        Optional<Category> category = categoryService.findById(categoryId);
        return category
                .map(c -> ResponseEntity.ok(productService.findByCategory(c)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search/price")
    public ResponseEntity<List<Product>> findByPriceBetween(
            @RequestParam Double min,
            @RequestParam Double max) {
        return ResponseEntity.ok(productService.findByPriceBetween(min, max));
    }
}

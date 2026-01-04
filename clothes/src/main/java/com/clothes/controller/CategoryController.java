package com.clothes.controller;

import com.clothes.model.Category;
import com.clothes.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("categories")
@CrossOrigin("*")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @PostMapping("")
    public ResponseEntity<String> create(@RequestBody Category category) {
        categoryService.save(category);
        ResponseEntity<String> res = new ResponseEntity<>("Add successfully", HttpStatus.OK);
        return res;
    }

    @GetMapping("")
    public ResponseEntity<Iterable<Category>> findAll() {
        return ResponseEntity.ok(categoryService.findAll());
    }

    @GetMapping("{id}")
    public ResponseEntity<Category> getOne(@PathVariable(name = "id") Long id){
        Optional<Category> category = categoryService.findById(id);
        ResponseEntity<Category> res = new ResponseEntity<>(category.get(), HttpStatus.OK);
        return res;
    }

    @PutMapping("{id}")
    public ResponseEntity<String> update(@PathVariable(name = "id") Long id, @RequestBody Category category) {
        category.setId(id);
        categoryService.save(category);
        ResponseEntity<String> res = new ResponseEntity<>("Update successfully", HttpStatus.OK);
        return res;
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> delete(@PathVariable(name = "id") Long id){
        categoryService.remove(id);
        ResponseEntity<String> res = new ResponseEntity<>("Delete successfully", HttpStatus.OK);
        return res;
    }


    @GetMapping("/search/name")
    public ResponseEntity<List<Category>> findByName(@RequestParam String name) {
        return ResponseEntity.ok(categoryService.findByNameContainingIgnoreCase(name));
    }
}

package com.clothes.service;

import com.clothes.model.Category;

import java.util.List;

public interface CategoryService extends IGenerateService<Category> {

    List<Category> findByNameContainingIgnoreCase(String name);

}

package com.examly.springapp.controller;

import com.examly.springapp.repository.PortfolioRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DataController {

    private final PortfolioRepository repository;

    public DataController(PortfolioRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/data")
    public Object getAllData() {
        return repository.findAll();
    }
}
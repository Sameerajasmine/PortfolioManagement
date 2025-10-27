package com.examly.springapp.controller;

import com.examly.springapp.model.Portfolio;
import com.examly.springapp.service.PortfolioService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/portfolio")
public class PortfolioController {

    private final PortfolioService service;

    public PortfolioController(PortfolioService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<Portfolio> getPortfolio(@RequestParam(required = false) String username) {
        if (username == null || username.isEmpty()) {
            username = "anonymous";
        }
        Portfolio portfolio = service.getOrCreatePortfolio(username);
        return ResponseEntity.ok(portfolio);
    }

    @PostMapping
    public ResponseEntity<Portfolio> saveOrUpdatePortfolio(@RequestBody Portfolio portfolio) {
        if (portfolio.getUsername() == null || portfolio.getUsername().isEmpty()) {
            portfolio.setUsername("anonymous");
        }
        Portfolio saved = service.saveOrUpdate(portfolio);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping
    public ResponseEntity<Void> deletePortfolio(Principal principal) {
        String username = getUsernameFromPrincipal(principal);
        service.deleteByUsername(username);
        return ResponseEntity.ok().build();
    }

    private String getUsernameFromPrincipal(Principal principal) {
        if (principal == null) {
            return "anonymous";
        }
        return principal.getName();
    }
}

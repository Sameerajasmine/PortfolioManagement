package com.examly.springapp.repository;

import com.examly.springapp.model.Portfolio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {
  Optional<Portfolio> findByUsername(String username);
}
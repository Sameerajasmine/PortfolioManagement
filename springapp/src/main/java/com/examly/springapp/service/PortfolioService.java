package com.examly.springapp.service;

import com.examly.springapp.model.Portfolio;
import com.examly.springapp.repository.PortfolioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PortfolioService {

    @Autowired
    private PortfolioRepository repository;

    /**
     * Return an existing portfolio for the given username, or create one with
     * empty sections (""), save it and return it.
     */
    public Portfolio getOrCreatePortfolio(String username) {
        Optional<Portfolio> opt = repository.findByUsername(username);
        return opt.orElseGet(() -> {
            Portfolio portfolio = new Portfolio();
            portfolio.setUsername(username);
            // Tests expect empty strings rather than nulls
            portfolio.setAboutSection("");
            portfolio.setProjectsSection("");
            portfolio.setContactSection("");
            return repository.save(portfolio);
        });
    }

    /**
     * Update existing portfolio fields if present, otherwise save the provided portfolio.
     * Keeps method name `saveOrUpdate` because your controller calls this name.
     */
    public Portfolio saveOrUpdate(Portfolio portfolio) {
        return repository.findByUsername(portfolio.getUsername())
            .map(existing -> {
                existing.setUsername(portfolio.getUsername());
                existing.setAboutSection(portfolio.getAboutSection());
                existing.setProjectsSection(portfolio.getProjectsSection());
                existing.setContactSection(portfolio.getContactSection());
                return repository.save(existing);
            })
            .orElseGet(() -> repository.save(portfolio));
    }

    /**
     * Delete the portfolio for the given username if it exists.
     */
    public void deleteByUsername(String username) {
        repository.findByUsername(username).ifPresent(repository::delete);
    }
}

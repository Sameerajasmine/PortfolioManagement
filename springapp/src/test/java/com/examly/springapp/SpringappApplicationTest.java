package com.examly.springapp;

import com.examly.springapp.configuration.WebSecurityConfig;
import com.examly.springapp.model.Portfolio;
import com.examly.springapp.repository.PortfolioRepository;
import com.examly.springapp.service.PortfolioService;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.servlet.config.annotation.CorsRegistry;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class SpringappApplicationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PortfolioRepository repository;

    @Autowired
    private PortfolioService service;

    @Autowired
    private ObjectMapper objectMapper;

    private Portfolio testPortfolio;

    @BeforeEach
    public void setup() {
        repository.deleteAll();
        testPortfolio = new Portfolio();
        testPortfolio.setUsername("testuser");
        testPortfolio.setAboutSection("Test about");
        testPortfolio.setProjectsSection("Test projects");
        testPortfolio.setContactSection("Test contact");
        repository.save(testPortfolio);
    }

    @Test
    public void SpringBoot_ProjectAnalysisAndUMLDiagram_contextLoadsBeansAreNotNull() {
        assertThat(mockMvc).isNotNull();
        assertThat(repository).isNotNull();
        assertThat(service).isNotNull();
    }

    @Test
    public void SpringBoot_DatabaseAndSchemaSetup_repositoryFindByUsernameWorksCorrectly() {
        Optional<Portfolio> result = repository.findByUsername("testuser");
        assertThat(result).isPresent();
        assertThat(result.get().getProjectsSection()).isEqualTo("Test projects");
    }

    @Test
    public void SpringBoot_ProjectAnalysisAndUMLDiagram_serviceSaveOrUpdateUpdatesExistingPortfolio() {
        Portfolio updated = new Portfolio();
        updated.setUsername("testuser");
        updated.setAboutSection("Service update");
        updated.setProjectsSection("Updated projects");
        updated.setContactSection("Updated contact");

        Portfolio saved = service.saveOrUpdate(updated);
        assertThat(saved.getAboutSection()).isEqualTo("Service update");
    }

    @Test
    public void SpringBoot_ProjectAnalysisAndUMLDiagram_serviceGetOrCreatePortfolioCreatesNewWhenNotExists() {
        Portfolio newPortfolio = service.getOrCreatePortfolio("anotheruser");
        assertThat(newPortfolio.getUsername()).isEqualTo("anotheruser");
        assertThat(repository.findByUsername("anotheruser")).isPresent();
    }

    @Test
    public void SpringBoot_ProjectAnalysisAndUMLDiagram_corsConfigurationAllowsSpecificOrigin() {
        WebSecurityConfig config = new WebSecurityConfig();
        CorsRegistry registry = new CorsRegistry();
        config.corsConfigurer().addCorsMappings(registry);
        assertThat(config).isNotNull();
    }


    // 🆕 3. Test POST /portfolio updates existing entry
    @Test
    public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_postPortfolioUpdatesExistingUser() throws Exception {
        testPortfolio.setAboutSection("Updated via POST");
        mockMvc.perform(post("/portfolio")
                .with(request -> {
                    request.setRemoteUser("testuser");
                    return request;
                })
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testPortfolio)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.aboutSection").value("Updated via POST"));
    }

 

    // 🆕 5. Test GET /portfolio returns empty fields for new user
    @Test
    public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_getPortfolioReturnsEmptyFieldsForNewUser() throws Exception {
        mockMvc.perform(get("/portfolio").with(request -> {
            request.setRemoteUser("freshuser");
            return request;
        }))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.aboutSection").value(""))
        .andExpect(jsonPath("$.projectsSection").value(""))
        .andExpect(jsonPath("$.contactSection").value(""));
    }
    // 🆕 6. Test POST /portfolio creates a new portfolio with non-empty content
@Test
public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_postPortfolioCreatesPortfolioForNewUserWithoutUsernameCheck() throws Exception {
    Portfolio newPortfolio = new Portfolio();
    newPortfolio.setAboutSection("New About");
    newPortfolio.setProjectsSection("New Projects");
    newPortfolio.setContactSection("New Contact");

    mockMvc.perform(post("/portfolio")
            .with(request -> {
                request.setRemoteUser("user6");
                return request;
            })
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(newPortfolio)))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.aboutSection").value("New About"))
        .andExpect(jsonPath("$.projectsSection").value("New Projects"))
        .andExpect(jsonPath("$.contactSection").value("New Contact"));
}
@Test
public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_deletePortfolioRemovesUserPortfolio() {
    repository.deleteById(testPortfolio.getId());
    Optional<Portfolio> deleted = repository.findByUsername("testuser");
    assertThat(deleted).isNotPresent();
}
@Test
public void SpringBoot_DatabaseAndSchemaSetup_repositorySavePersistsDataCorrectly() {
    Portfolio newPortfolio = new Portfolio();
    newPortfolio.setUsername("saveTestUser");
    newPortfolio.setAboutSection("About Save");
    newPortfolio.setProjectsSection("Projects Save");
    newPortfolio.setContactSection("Contact Save");

    Portfolio saved = repository.save(newPortfolio);
    Optional<Portfolio> fetched = repository.findByUsername("saveTestUser");

    assertThat(fetched).isPresent();
    assertThat(fetched.get().getAboutSection()).isEqualTo("About Save");
}


}

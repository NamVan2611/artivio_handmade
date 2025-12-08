package com.artivio.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.Instant;

@Entity
@Table(name = "custom_requests")
@Getter
@Setter
@NoArgsConstructor
public class CustomRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String productName;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String imageUrl;

    @NotNull
    @Column(nullable = false)
    private LocalDate desiredCompletionTime;

    @NotNull
    @Column(nullable = false)
    private BigDecimal budget;

    @Column(nullable = false)
    private String status = "PENDING_APPROVAL"; // PENDING_APPROVAL, IN_PROGRESS, COMPLETED

    @ManyToOne(optional = false)
    @JsonIgnoreProperties({"customRequests"})
    private User customer;

    @ManyToOne
    @JsonIgnoreProperties({"assignedRequests"})
    private User assignedAdmin;

    private Instant createdAt = Instant.now();

    private Instant updatedAt = Instant.now();

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = Instant.now();
    }
}


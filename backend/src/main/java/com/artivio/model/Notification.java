package com.artivio.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JsonIgnoreProperties({"notifications"})
    private User recipient;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(nullable = false)
    private String type; // NEW_REQUEST, REQUEST_ACCEPTED, REQUEST_COMPLETED, etc.

    private Boolean isRead = false;

    private Long relatedEntityId; // ID of related CustomRequest, Order, etc.

    private String relatedEntityType; // CUSTOM_REQUEST, ORDER, etc.

    private Instant createdAt = Instant.now();
}












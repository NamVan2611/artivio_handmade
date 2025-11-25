package com.artivio.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "chat_messages")
@Getter
@Setter
@NoArgsConstructor
public class ChatMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(optional = false)
    @JsonIgnoreProperties({"sentMessages"})
    private User sender;

    @NotNull
    @ManyToOne(optional = false)
    @JsonIgnoreProperties({"receivedMessages"})
    private User recipient;

    @NotBlank
    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    private String messageType = "TEXT"; // TEXT, IMAGE, FILE

    private String fileUrl;

    @ManyToOne
    @JsonIgnoreProperties({"messages"})
    private CustomRequest customRequest;

    private Instant sentAt = Instant.now();
}









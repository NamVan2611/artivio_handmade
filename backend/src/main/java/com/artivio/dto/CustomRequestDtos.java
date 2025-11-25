package com.artivio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

public class CustomRequestDtos {
    @Data
    public static class CreateRequest {
        @NotBlank
        private String productName;
        
        @NotBlank
        private String description;
        
        private String imageUrl;
        
        @NotNull
        private LocalDate desiredCompletionTime;
        
        @NotNull
        @Positive
        private BigDecimal budget;
    }

    @Data
    public static class UpdateStatusRequest {
        private String status;
    }
}

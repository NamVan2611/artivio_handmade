package com.artivio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

public class ChatDtos {
    @Data
    public static class SendMessageRequest {
        @NotNull
        private Long recipientId;
        @NotBlank
        private String content;
        private Long customRequestId;
    }
}






package com.artivio.controller;

import com.artivio.dto.ChatDtos;
import com.artivio.model.ChatMessage;
import com.artivio.service.ChatService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chats")
public class ChatController {
    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ResponseEntity<ChatMessage> sendMessage(@AuthenticationPrincipal UserDetails user,
                                                    @Valid @RequestBody ChatDtos.SendMessageRequest request) {
        return ResponseEntity.ok(chatService.sendMessage(user.getUsername(), request));
    }

    @GetMapping("/with/{userId}")
    public ResponseEntity<List<ChatMessage>> getConversation(@PathVariable Long userId,
                                                              @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(chatService.getConversation(user.getUsername(), userId));
    }

    @GetMapping("/custom-request/{requestId}")
    public ResponseEntity<List<ChatMessage>> getMessagesForCustomRequest(@PathVariable Long requestId) {
        return ResponseEntity.ok(chatService.getMessagesForCustomRequest(requestId));
    }
}









package com.artivio.service;

import com.artivio.dto.ChatDtos;
import com.artivio.model.ChatMessage;
import com.artivio.model.CustomRequest;
import com.artivio.model.User;
import com.artivio.repository.ChatMessageRepository;
import com.artivio.repository.CustomRequestRepository;
import com.artivio.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ChatService {
    private final ChatMessageRepository chatMessageRepository;
    private final UserRepository userRepository;
    private final CustomRequestRepository customRequestRepository;

    public ChatService(ChatMessageRepository chatMessageRepository,
                       UserRepository userRepository,
                       CustomRequestRepository customRequestRepository) {
        this.chatMessageRepository = chatMessageRepository;
        this.userRepository = userRepository;
        this.customRequestRepository = customRequestRepository;
    }

    @Transactional
    public ChatMessage sendMessage(String senderUsername, ChatDtos.SendMessageRequest request) {
        User sender = userRepository.findByUsername(senderUsername)
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        
        User recipient = userRepository.findById(request.getRecipientId())
                .orElseThrow(() -> new RuntimeException("Recipient not found"));

        ChatMessage message = new ChatMessage();
        message.setSender(sender);
        message.setRecipient(recipient);
        message.setContent(request.getContent());
        
        if (request.getCustomRequestId() != null) {
            CustomRequest customRequest = customRequestRepository.findById(request.getCustomRequestId())
                    .orElseThrow(() -> new RuntimeException("Custom request not found"));
            message.setCustomRequest(customRequest);
        }

        return chatMessageRepository.save(message);
    }

    public List<ChatMessage> getConversation(String username, Long otherUserId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        User otherUser = userRepository.findById(otherUserId)
                .orElseThrow(() -> new RuntimeException("Other user not found"));

        return chatMessageRepository.findBySenderAndRecipientOrSenderAndRecipientOrderBySentAtAsc(
                user, otherUser, otherUser, user
        );
    }

    public List<ChatMessage> getMessagesForCustomRequest(Long customRequestId) {
        CustomRequest customRequest = customRequestRepository.findById(customRequestId)
                .orElseThrow(() -> new RuntimeException("Custom request not found"));
        
        return chatMessageRepository.findByCustomRequestOrderBySentAtAsc(customRequest);
    }
}









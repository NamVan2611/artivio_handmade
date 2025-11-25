package com.artivio.repository;

import com.artivio.model.ChatMessage;
import com.artivio.model.CustomRequest;
import com.artivio.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findBySenderAndRecipientOrSenderAndRecipientOrderBySentAtAsc(
            User sender1, User recipient1, User sender2, User recipient2
    );
    List<ChatMessage> findByCustomRequestOrderBySentAtAsc(CustomRequest customRequest);
}









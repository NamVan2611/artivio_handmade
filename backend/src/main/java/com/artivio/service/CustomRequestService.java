package com.artivio.service;

import com.artivio.dto.CustomRequestDtos;
import com.artivio.model.CustomRequest;
import com.artivio.model.Notification;
import com.artivio.model.User;
import com.artivio.repository.CustomRequestRepository;
import com.artivio.repository.NotificationRepository;
import com.artivio.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomRequestService {
    private final CustomRequestRepository customRequestRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public CustomRequestService(CustomRequestRepository customRequestRepository,
                                UserRepository userRepository,
                                NotificationRepository notificationRepository) {
        this.customRequestRepository = customRequestRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    @Transactional
    public CustomRequest createRequest(String username, CustomRequestDtos.CreateRequest request) {
        User customer = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        CustomRequest customRequest = new CustomRequest();
        customRequest.setProductName(request.getProductName());
        customRequest.setDescription(request.getDescription());
        customRequest.setImageUrl(request.getImageUrl());
        customRequest.setDesiredCompletionTime(request.getDesiredCompletionTime());
        customRequest.setBudget(request.getBudget());
        customRequest.setCustomer(customer);
        customRequest.setStatus("PENDING_APPROVAL");

        CustomRequest saved = customRequestRepository.save(customRequest);

        // Notify all admins
        notifyAllAdminsNewRequest(saved);

        return saved;
    }

    public List<CustomRequest> getMyRequests(String username) {
        User customer = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return customRequestRepository.findByCustomerOrderByCreatedAtDesc(customer);
    }

    public List<CustomRequest> getAllRequests() {
        return customRequestRepository.findAllByOrderByCreatedAtDesc();
    }

    public CustomRequest getRequestById(Long id) {
        return customRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));
    }

    @Transactional
    public CustomRequest acceptRequest(Long requestId, String adminUsername) {
        CustomRequest request = customRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (!"PENDING_APPROVAL".equals(request.getStatus())) {
            throw new RuntimeException("Request cannot be accepted. Status: " + request.getStatus());
        }

        User admin = userRepository.findByUsername(adminUsername)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        request.setAssignedAdmin(admin);
        request.setStatus("IN_PROGRESS");

        CustomRequest saved = customRequestRepository.save(request);

        // Notify customer
        notifyCustomerRequestAccepted(saved);

        return saved;
    }

    @Transactional
    public CustomRequest markComplete(Long requestId, String adminUsername) {
        CustomRequest request = customRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        User admin = userRepository.findByUsername(adminUsername)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!admin.equals(request.getAssignedAdmin())) {
            throw new RuntimeException("Only the assigned admin can mark this request as complete");
        }

        if (!"IN_PROGRESS".equals(request.getStatus())) {
            throw new RuntimeException("Request is not in progress");
        }

        request.setStatus("COMPLETED");
        CustomRequest saved = customRequestRepository.save(request);

        // Notify customer
        notifyCustomerRequestCompleted(saved);

        return saved;
    }

    private void notifyAllAdminsNewRequest(CustomRequest request) {
        List<User> allUsers = userRepository.findAll();
        List<User> admins = allUsers.stream()
                .filter(user -> user.getRoles() != null && user.getRoles().contains(com.artivio.model.Role.ADMIN))
                .toList();

        for (User admin : admins) {
            Notification notification = new Notification();
            notification.setRecipient(admin);
            notification.setTitle("New Custom Request");
            notification.setMessage("New custom request: " + request.getProductName() + " from " + request.getCustomer().getUsername());
            notification.setType("NEW_REQUEST");
            notification.setRelatedEntityId(request.getId());
            notification.setRelatedEntityType("CUSTOM_REQUEST");
            notification.setIsRead(false);
            notificationRepository.save(notification);
        }
    }

    private void notifyCustomerRequestAccepted(CustomRequest request) {
        Notification notification = new Notification();
        notification.setRecipient(request.getCustomer());
        notification.setTitle("Request Accepted");
        notification.setMessage("Your custom request '" + request.getProductName() + "' has been accepted by " + request.getAssignedAdmin().getUsername());
        notification.setType("REQUEST_ACCEPTED");
        notification.setRelatedEntityId(request.getId());
        notification.setRelatedEntityType("CUSTOM_REQUEST");
        notification.setIsRead(false);
        notificationRepository.save(notification);
    }

    private void notifyCustomerRequestCompleted(CustomRequest request) {
        Notification notification = new Notification();
        notification.setRecipient(request.getCustomer());
        notification.setTitle("Product Completed");
        notification.setMessage("Your product '" + request.getProductName() + "' is completed.");
        notification.setType("REQUEST_COMPLETED");
        notification.setRelatedEntityId(request.getId());
        notification.setRelatedEntityType("CUSTOM_REQUEST");
        notification.setIsRead(false);
        notificationRepository.save(notification);
    }
}


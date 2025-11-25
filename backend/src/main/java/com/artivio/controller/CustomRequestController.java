package com.artivio.controller;

import com.artivio.dto.CustomRequestDtos;
import com.artivio.model.CustomRequest;
import com.artivio.service.CustomRequestService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/custom-requests")
public class CustomRequestController {
    private final CustomRequestService customRequestService;

    public CustomRequestController(CustomRequestService customRequestService) {
        this.customRequestService = customRequestService;
    }

    @PostMapping
    public ResponseEntity<CustomRequest> create(@AuthenticationPrincipal UserDetails user,
                                                @Valid @RequestBody CustomRequestDtos.CreateRequest request) {
        return ResponseEntity.ok(customRequestService.createRequest(user.getUsername(), request));
    }

    @GetMapping("/me")
    public ResponseEntity<List<CustomRequest>> getMyRequests(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(customRequestService.getMyRequests(user.getUsername()));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<List<CustomRequest>> getAllRequests() {
        return ResponseEntity.ok(customRequestService.getAllRequests());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/accept")
    public ResponseEntity<CustomRequest> acceptRequest(@PathVariable Long id,
                                                        @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(customRequestService.acceptRequest(id, user.getUsername()));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/complete")
    public ResponseEntity<CustomRequest> markComplete(@PathVariable Long id,
                                                       @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(customRequestService.markComplete(id, user.getUsername()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CustomRequest> getRequest(@PathVariable Long id) {
        return ResponseEntity.ok(customRequestService.getRequestById(id));
    }
}


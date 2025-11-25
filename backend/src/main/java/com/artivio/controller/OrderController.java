package com.artivio.controller;

import com.artivio.dto.OrderDtos;
import com.artivio.model.Order;
import com.artivio.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Order create(@AuthenticationPrincipal UserDetails user,
                        @Valid @RequestBody OrderDtos.CreateOrderRequest request) {
        return orderService.createOrder(user.getUsername(), request);
    }

    @GetMapping("/me")
    public List<Order> myOrders(@AuthenticationPrincipal UserDetails user) {
        return orderService.listMyOrders(user.getUsername());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public List<Order> listAll() {
        return orderService.listAll();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PatchMapping("/{id}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String status = body.getOrDefault("status", "PENDING");
        return ResponseEntity.ok(orderService.updateStatus(id, status));
    }
}






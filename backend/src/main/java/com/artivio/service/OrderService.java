package com.artivio.service;

import com.artivio.dto.OrderDtos;
import com.artivio.model.Order;
import com.artivio.model.OrderItem;
import com.artivio.model.Product;
import com.artivio.model.User;
import com.artivio.repository.OrderRepository;
import com.artivio.repository.ProductRepository;
import com.artivio.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Order createOrder(String username, OrderDtos.CreateOrderRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalStateException("User not found: " + username));
        
        Order order = new Order();
        order.setUser(user);
        order.setStatus("PENDING");
        order.setShippingAddress(request.getShippingAddress());
        order.setShippingPhone(request.getShippingPhone());
        order.setShippingName(request.getShippingName());
        order.setPaymentMethod(request.getPaymentMethod());
        order.setPaymentStatus("UNPAID");

        BigDecimal total = BigDecimal.ZERO;
        for (OrderDtos.CreateOrderItem itemDto : request.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new IllegalStateException("Product not found with id: " + itemDto.getProductId()));
            
            // Check if product price is null
            if (product.getPrice() == null) {
                throw new IllegalStateException("Product price is not set for product: " + product.getName());
            }
            
            // Check if product has sufficient stock
            if (product.getStock() == null || product.getStock() < itemDto.getQuantity()) {
                throw new IllegalStateException("Insufficient stock for product: " + product.getName() + ". Available: " + (product.getStock() != null ? product.getStock() : 0) + ", Requested: " + itemDto.getQuantity());
            }
            
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(itemDto.getQuantity());
            item.setUnitPrice(product.getPrice());
            item.setLineTotal(product.getPrice().multiply(BigDecimal.valueOf(itemDto.getQuantity())));
            order.getItems().add(item);
            total = total.add(item.getLineTotal());
            
            // Decrease product stock
            product.setStock(product.getStock() - itemDto.getQuantity());
            productRepository.save(product);
        }
        order.setTotalAmount(total);
        return orderRepository.save(order);
    }

    public List<Order> listMyOrders(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        return orderRepository.findByUser(user);
    }

    public List<Order> listAll() {
        return orderRepository.findAll();
    }

    @Transactional
    public Order updateStatus(Long id, String status) {
        Order order = orderRepository.findById(id).orElseThrow();
        String oldStatus = order.getStatus();
        order.setStatus(status);
        Order savedOrder = orderRepository.save(order);
        
        // If order is cancelled, restore stock
        if ("CANCELLED".equalsIgnoreCase(status) && !"CANCELLED".equalsIgnoreCase(oldStatus)) {
            restoreStock(order);
        }
        
        return savedOrder;
    }
    
    private void restoreStock(Order order) {
        for (OrderItem item : order.getItems()) {
            Product product = item.getProduct();
            if (product.getStock() != null) {
                product.setStock(product.getStock() + item.getQuantity());
                productRepository.save(product);
            }
        }
    }
}






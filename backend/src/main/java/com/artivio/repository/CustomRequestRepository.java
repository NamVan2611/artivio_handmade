package com.artivio.repository;

import com.artivio.model.CustomRequest;
import com.artivio.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CustomRequestRepository extends JpaRepository<CustomRequest, Long> {
    List<CustomRequest> findByCustomerOrderByCreatedAtDesc(User customer);
    List<CustomRequest> findAllByOrderByCreatedAtDesc();
    List<CustomRequest> findByAssignedAdminOrderByCreatedAtDesc(User admin);
    List<CustomRequest> findByStatusOrderByCreatedAtDesc(String status);
}












package com.artivio.controller;

import com.artivio.model.Role;
import com.artivio.model.User;
import com.artivio.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/users")
@PreAuthorize("hasRole('ADMIN')")
public class UserAdminController {
    private final UserRepository userRepository;

    public UserAdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<User> list() {
        return userRepository.findAll();
    }

    @PatchMapping("/{id}/roles")
    public User updateRoles(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        User user = userRepository.findById(id).orElseThrow();
        Object rolesObj = body.get("roles");
        if (rolesObj instanceof List<?> list) {
            Set<Role> roles = list.stream()
                    .filter(String.class::isInstance)
                    .map(String.class::cast)
                    .map(String::toUpperCase)
                    .map(Role::valueOf)
                    .collect(java.util.stream.Collectors.toSet());
            user.setRoles(roles);
        }
        return userRepository.save(user);
    }
}






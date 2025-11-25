package com.artivio.controller;

import com.artivio.model.Product;
import com.artivio.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public Page<Product> list(@RequestParam(defaultValue = "0") int page,
                              @RequestParam(defaultValue = "12") int size,
                              @RequestParam(required = false) Long categoryId) {
        return productService.list(page, size, categoryId);
    }
    
    @GetMapping("/filter")
    public Page<Product> listWithFilters(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) String material,
            @RequestParam(required = false) Boolean inStock,
            @RequestParam(required = false) String sortBy,
            @RequestParam(required = false) String sortDir) {
        return productService.listWithFilters(page, size, categoryId, minPrice, maxPrice, 
                                             material, inStock, sortBy, sortDir);
    }
    
    @GetMapping("/materials")
    public List<String> getMaterials() {
        return productService.getAllMaterials();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> get(@PathVariable Long id) {
        return productService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public Product create(@Valid @RequestBody Product product,
                          @RequestParam(required = false) Long categoryId) {
        return productService.create(product, categoryId);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public Product update(@PathVariable Long id, @Valid @RequestBody Product product,
                          @RequestParam(required = false) Long categoryId) {
        return productService.update(id, product, categoryId);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/from-custom-request/{requestId}")
    public ResponseEntity<Product> createFromCustomRequest(@PathVariable Long requestId,
                                                           @RequestParam(required = false) Long categoryId) {
        return ResponseEntity.ok(productService.createFromCustomRequest(requestId, categoryId));
    }
}

 
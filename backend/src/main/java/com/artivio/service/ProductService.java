package com.artivio.service;

import com.artivio.model.Category;
import com.artivio.model.CustomRequest;
import com.artivio.model.Product;
import com.artivio.repository.CategoryRepository;
import com.artivio.repository.CustomRequestRepository;
import com.artivio.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final CustomRequestRepository customRequestRepository;

    public ProductService(ProductRepository productRepository, 
                         CategoryRepository categoryRepository,
                         CustomRequestRepository customRequestRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.customRequestRepository = customRequestRepository;
    }

    public Page<Product> list(int page, int size, Long categoryId) {
        if (categoryId != null) {
            return productRepository.findByCategoryId(categoryId, PageRequest.of(page, size));
        }
        return productRepository.findAll(PageRequest.of(page, size));
    }
    
    public Page<Product> listWithFilters(int page, int size, Long categoryId, BigDecimal minPrice, 
                                         BigDecimal maxPrice, String material, Boolean inStock, String sortBy, String sortDir) {
        Sort sort = Sort.by("createdAt").descending();
        if (sortBy != null && !sortBy.isEmpty()) {
            Sort.Direction direction = sortDir != null && sortDir.equalsIgnoreCase("asc") ? 
                Sort.Direction.ASC : Sort.Direction.DESC;
            sort = Sort.by(direction, sortBy);
        }
        Pageable pageable = PageRequest.of(page, size, sort);
        return productRepository.findByFilters(categoryId, minPrice, maxPrice, material, inStock, pageable);
    }
    
    public List<String> getAllMaterials() {
        return productRepository.findAllMaterials();
    }

    public Product create(Product p, Long categoryId) {
        p.setId(null);
        if (categoryId != null) {
            Category c = categoryRepository.findById(categoryId).orElseThrow();
            p.setCategory(c);
        }
        return productRepository.save(p);
    }

    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    public Product update(Long id, Product update, Long categoryId) {
        Product existing = productRepository.findById(id).orElseThrow();
        existing.setName(update.getName());
        existing.setDescription(update.getDescription());
        existing.setImageUrl(update.getImageUrl());
        existing.setPrice(update.getPrice());
        existing.setMaterial(update.getMaterial());
        existing.setStock(update.getStock());
        if (categoryId != null) {
            Category c = categoryRepository.findById(categoryId).orElseThrow();
            existing.setCategory(c);
        }
        return productRepository.save(existing);
    }

    public void delete(Long id) {
        productRepository.deleteById(id);
    }

    @Transactional
    public Product createFromCustomRequest(Long requestId, Long categoryId) {
        CustomRequest request = customRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Custom request not found"));

        if (!"COMPLETED".equals(request.getStatus())) {
            throw new RuntimeException("Custom request must be completed before creating a product");
        }

        Product product = new Product();
        product.setName(request.getProductName());
        product.setDescription(request.getDescription());
        product.setImageUrl(request.getImageUrl());
        product.setPrice(request.getBudget());
        product.setStock(1); // Default stock for custom products

        if (categoryId != null) {
            Category c = categoryRepository.findById(categoryId).orElseThrow();
            product.setCategory(c);
        }

        return productRepository.save(product);
    }
}

 
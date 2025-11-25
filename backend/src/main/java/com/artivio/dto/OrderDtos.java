package com.artivio.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

public class OrderDtos {
    @Data
    public static class CreateOrderItem {
        @NotNull
        private Long productId;
        @Min(1)
        private int quantity;
    }

    @Data
    public static class CreateOrderRequest {
        @NotEmpty
        private List<CreateOrderItem> items;
        private String note;
        private String shippingAddress;
        private String shippingPhone;
        private String shippingName;
        private String paymentMethod;
    }
}






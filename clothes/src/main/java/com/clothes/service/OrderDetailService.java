package com.clothes.service;

import com.clothes.dto.OrderDetailResponse;
import com.clothes.model.OrderDetail;

import java.util.List;

public interface OrderDetailService extends IGenerateService<OrderDetail> {
    List<OrderDetailResponse> getDetailByOrderId(Long orderId);
}

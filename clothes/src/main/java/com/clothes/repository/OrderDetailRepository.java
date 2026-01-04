package com.clothes.repository;

import com.clothes.dto.OrderDetailResponse;
import com.clothes.model.OrderDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderDetailRepository extends JpaRepository<OrderDetail, Long> {

    @Query("""
        SELECT new com.clothes.dto.OrderDetailResponse(
            od.nameProduct,
            od.quantity,
            od.price,
            o.orderDate
        )
        FROM OrderDetail od
        JOIN od.order o
        WHERE o.id = :orderId
    """)

    List<OrderDetailResponse> findDetailByOrderId(Long orderId);
}

package com.flower.service;
import com.baomidou.mybatisplus.extension.service.IService;
import com.flower.entity.Orders;
import java.util.List;

public interface OrdersService extends IService<Orders> {
    Orders createOrder(Long userId, List<Long> cartIds, String remark, Long addressId);
    boolean payOrder(Long orderId, Integer payMethod);
    boolean cancelOrder(Long orderId, String reason);
    boolean confirmReceive(Long orderId);
    List<Orders> listByUserId(Long userId);
}

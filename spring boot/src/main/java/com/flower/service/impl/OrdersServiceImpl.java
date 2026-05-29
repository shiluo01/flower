package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.*;
import com.flower.mapper.OrdersMapper;
import com.flower.service.*;
import org.springframework.stereotype.Service;
import javax.annotation.Resource;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

@Service
public class OrdersServiceImpl extends ServiceImpl<OrdersMapper, Orders> implements OrdersService {
    @Resource
    private CartService cartService;
    @Resource
    private OrderItemService orderItemService;
    @Resource
    private PaymentService paymentService;
    @Resource
    private DeliveryService deliveryService;
    @Resource
    private AddressService addressService;

    @Override
    public Orders createOrder(Long userId, List<Long> cartIds, String remark, Long addressId) {
        List<Cart> cartList = cartService.listByIds(cartIds);
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (Cart cart : cartList) {
            totalAmount = totalAmount.add(cart.getPrice().multiply(new BigDecimal(cart.getCount())));
        }
        Orders order = new Orders();
        order.setOrderNo(generateOrderNo());
        order.setUserId(userId);
        order.setTotalAmount(totalAmount);
        order.setPayAmount(totalAmount);
        order.setDiscountAmount(BigDecimal.ZERO);
        order.setStatus(0);
        order.setRemark(remark);
        // 关联收货地址
        if (addressId != null) {
            Address addr = addressService.getById(addressId);
            if (addr != null) {
                order.setReceiverName(addr.getReceiverName());
                order.setReceiverPhone(addr.getReceiverPhone());
                order.setReceiverAddress(addr.getProvince() + addr.getCity() + addr.getDistrict() + addr.getDetail());
            }
        }
        save(order);
        for (Cart cart : cartList) {
            OrderItem item = new OrderItem();
            item.setOrderId(order.getId());
            item.setProductId(cart.getProductId());
            item.setProductName(cart.getProductName());
            item.setProductImage(cart.getProductImage());
            item.setPrice(cart.getPrice());
            item.setCount(cart.getCount());
            item.setSubtotal(cart.getPrice().multiply(new BigDecimal(cart.getCount())));
            orderItemService.save(item);
        }
        cartService.removeByIds(cartIds);
        return order;
    }

    @Override
    public boolean payOrder(Long orderId, Integer payMethod) {
        Orders order = getById(orderId);
        if (order == null || order.getStatus() != 0) {
            return false;
        }
        order.setStatus(1);
        order.setPayTime(new Date());
        updateById(order);
        Payment payment = new Payment();
        payment.setOrderId(orderId);
        payment.setPayNo("PAY" + System.currentTimeMillis());
        payment.setPayMethod(payMethod);
        payment.setAmount(order.getPayAmount());
        payment.setStatus(1);
        payment.setPayTime(new Date());
        paymentService.save(payment);
        return true;
    }

    @Override
    public boolean cancelOrder(Long orderId, String reason) {
        Orders order = getById(orderId);
        if (order == null || order.getStatus() > 1) {
            return false;
        }
        order.setStatus(5);
        order.setCancelReason(reason);
        order.setCloseTime(new Date());
        return updateById(order);
    }

    @Override
    public boolean confirmReceive(Long orderId) {
        Orders order = getById(orderId);
        if (order == null || order.getStatus() != 3) {
            return false;
        }
        order.setStatus(4);
        order.setReceiveTime(new Date());
        return updateById(order);
    }

    @Override
    public List<Orders> listByUserId(Long userId) {
        return lambdaQuery().eq(Orders::getUserId, userId).orderByDesc(Orders::getCreateTime).list();
    }

    private String generateOrderNo() {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMddHHmmss");
        return sdf.format(new Date()) + String.format("%04d", (int) (Math.random() * 10000));
    }
}

package com.flower.controller;

import com.flower.entity.OrderItem;
import com.flower.entity.Orders;
import com.flower.entity.R;
import com.flower.service.OrderItemService;
import com.flower.service.OrdersService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/order")
public class OrderController {
    @Resource
    OrdersService ordersService;
    @Resource
    OrderItemService orderItemService;

    @PostMapping("/create")
    public R create(@RequestBody Map<String, Object> params) {
        Long userId = CurrentUserHolder.get();
        @SuppressWarnings("unchecked")
        List<Integer> cartIds = (List<Integer>) params.get("cartIds");
        String remark = params.get("remark") != null ? params.get("remark").toString() : null;
        Long addressId = params.get("addressId") != null ? Long.valueOf(params.get("addressId").toString()) : null;
        List<Long> ids = new java.util.ArrayList<>();
        for (Integer id : cartIds) {
            ids.add(id.longValue());
        }
        Orders order = ordersService.createOrder(userId, ids, remark, addressId);
        return R.success(order);
    }

    @GetMapping("/list")
    public R list() {
        Long userId = CurrentUserHolder.get();
        List<Orders> list = ordersService.listByUserId(userId);
        return R.success(list);
    }

    /** 兼容旧接口：/list/{userId} */
    @GetMapping("/list/{userId}")
    public R listByUserId(@PathVariable Long userId) {
        List<Orders> list = ordersService.listByUserId(userId);
        return R.success(list);
    }

    @GetMapping("/detail/{id}")
    public R detail(@PathVariable Long id) {
        Orders order = ordersService.getById(id);
        if (order == null) {
            return R.error("订单不存在");
        }
        List<OrderItem> items = orderItemService.lambdaQuery().eq(OrderItem::getOrderId, id).list();
        return R.success(new java.util.HashMap<String, Object>() {{
            put("order", order);
            put("items", items);
        }});
    }

    @PutMapping("/pay")
    public R pay(@RequestBody Map<String, Object> params) {
        Long orderId = Long.valueOf(params.get("orderId").toString());
        Integer payMethod = Integer.valueOf(params.get("payMethod").toString());
        boolean success = ordersService.payOrder(orderId, payMethod);
        return success ? R.success("支付成功") : R.error("支付失败");
    }

    @PutMapping("/cancel")
    public R cancel(@RequestBody Map<String, Object> params) {
        Long orderId = Long.valueOf(params.get("orderId").toString());
        String reason = params.get("reason") != null ? params.get("reason").toString() : "用户取消";
        boolean success = ordersService.cancelOrder(orderId, reason);
        return success ? R.success("取消成功") : R.error("取消失败");
    }

    @PutMapping("/confirm/{id}")
    public R confirm(@PathVariable Long id) {
        boolean success = ordersService.confirmReceive(id);
        return success ? R.success("确认收货成功") : R.error("确认收货失败");
    }

    @PutMapping("/deliver/{id}")
    public R deliver(@PathVariable Long id) {
        Orders order = ordersService.getById(id);
        if (order == null || order.getStatus() != 1) {
            return R.error("无法发货");
        }
        order.setStatus(3);
        order.setDeliveryTime(new java.util.Date());
        ordersService.updateById(order);
        return R.success("发货成功");
    }
}

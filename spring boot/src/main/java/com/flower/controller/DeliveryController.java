package com.flower.controller;

import com.flower.entity.Delivery;
import com.flower.entity.R;
import com.flower.service.DeliveryService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;

@RestController
@RequestMapping("/delivery")
public class DeliveryController {
    @Resource
    DeliveryService deliveryService;

    @GetMapping("/order/{orderId}")
    public R getByOrder(@PathVariable Long orderId) {
        Delivery delivery = deliveryService.lambdaQuery().eq(Delivery::getOrderId, orderId).one();
        return delivery == null ? R.error("配送信息不存在") : R.success(delivery);
    }

    @PostMapping("/save")
    public R save(@RequestBody Delivery delivery) {
        boolean success = deliveryService.save(delivery);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody Delivery delivery) {
        boolean success = deliveryService.updateById(delivery);
        return success ? R.success("更新成功") : R.error("更新失败");
    }
}

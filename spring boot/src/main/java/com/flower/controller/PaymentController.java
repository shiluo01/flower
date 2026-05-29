package com.flower.controller;

import com.flower.entity.Payment;
import com.flower.entity.R;
import com.flower.service.PaymentService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;

@RestController
@RequestMapping("/payment")
public class PaymentController {
    @Resource
    PaymentService paymentService;

    @GetMapping("/order/{orderId}")
    public R getByOrder(@PathVariable Long orderId) {
        Payment payment = paymentService.lambdaQuery().eq(Payment::getOrderId, orderId).one();
        return payment == null ? R.error("支付记录不存在") : R.success(payment);
    }

    @GetMapping("/list")
    public R list() {
        return R.success(paymentService.list());
    }
}

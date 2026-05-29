package com.flower.controller;

import com.flower.entity.Refund;
import com.flower.entity.R;
import com.flower.service.RefundService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.Map;

@RestController
@RequestMapping("/refund")
public class RefundController {
    @Resource
    RefundService refundService;

    @PostMapping("/apply")
    public R apply(@RequestBody Refund refund) {
        refund.setStatus(0);
        boolean success = refundService.save(refund);
        return success ? R.success("申请成功") : R.error("申请失败");
    }

    @GetMapping("/list")
    public R list() {
        return R.success(refundService.list());
    }

    @PutMapping("/handle")
    public R handle(@RequestBody Map<String, Object> params) {
        Long id = Long.valueOf(params.get("id").toString());
        Integer status = Integer.valueOf(params.get("status").toString());
        Refund refund = refundService.getById(id);
        if (refund == null) {
            return R.error("退款记录不存在");
        }
        refund.setStatus(status);
        if (status == 1) {
            refund.setRefundTime(new java.util.Date());
        }
        refundService.updateById(refund);
        return R.success("处理成功");
    }
}

package com.flower.controller;

import com.flower.entity.Review;
import com.flower.entity.R;
import com.flower.service.ReviewService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/review")
public class ReviewController {
    @Resource
    ReviewService reviewService;

    @PostMapping("/save")
    public R save(@RequestBody Review review) {
        review.setUserId(CurrentUserHolder.get());
        review.setStatus(1);
        boolean success = reviewService.save(review);
        return success ? R.success("评价成功") : R.error("评价失败");
    }

    @GetMapping("/product/{productId}")
    public R listByProduct(@PathVariable Long productId) {
        List<Review> list = reviewService.lambdaQuery()
                .eq(Review::getProductId, productId)
                .eq(Review::getStatus, 1)
                .orderByDesc(Review::getCreateTime).list();
        return R.success(list);
    }

    @GetMapping("/list")
    public R list() {
        return R.success(reviewService.list());
    }

    @PutMapping("/status")
    public R updateStatus(@RequestBody Map<String, Object> params) {
        Long id = Long.valueOf(params.get("id").toString());
        Integer status = Integer.valueOf(params.get("status").toString());
        Review review = reviewService.getById(id);
        if (review == null) {
            return R.error("评价不存在");
        }
        review.setStatus(status);
        reviewService.updateById(review);
        return R.success("操作成功");
    }
}

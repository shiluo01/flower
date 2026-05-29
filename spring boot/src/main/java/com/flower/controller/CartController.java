package com.flower.controller;

import com.flower.entity.Cart;
import com.flower.entity.R;
import com.flower.service.CartService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/cart")
public class CartController {
    @Resource
    CartService cartService;

    @GetMapping("/list")
    public R list() {
        Long userId = CurrentUserHolder.get();
        List<Cart> list = cartService.listByUserId(userId);
        return R.success(list);
    }

    /** 兼容旧接口：/list/{userId} */
    @GetMapping("/list/{userId}")
    public R listByUserId(@PathVariable Long userId) {
        List<Cart> list = cartService.listByUserId(userId);
        return R.success(list);
    }

    @PostMapping("/add")
    public R add(@RequestBody Map<String, Object> params) {
        Long userId = CurrentUserHolder.get();
        Long productId = Long.valueOf(params.get("productId").toString());
        Integer count = params.get("count") != null ? Integer.valueOf(params.get("count").toString()) : 1;
        boolean success = cartService.addToCart(userId, productId, count);
        return success ? R.success("添加成功") : R.error("添加失败");
    }

    @PutMapping("/updateCount")
    public R updateCount(@RequestBody Map<String, Object> params) {
        Long cartId = Long.valueOf(params.get("cartId").toString());
        Integer count = Integer.valueOf(params.get("count").toString());
        boolean success = cartService.updateCount(cartId, count);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = cartService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }

    @DeleteMapping("/clear")
    public R clear() {
        Long userId = CurrentUserHolder.get();
        boolean success = cartService.lambdaUpdate().eq(Cart::getUserId, userId).remove();
        return success ? R.success("清空成功") : R.error("清空失败");
    }

    /** 兼容旧接口：/clear/{userId} */
    @DeleteMapping("/clear/{userId}")
    public R clearByUserId(@PathVariable Long userId) {
        boolean success = cartService.lambdaUpdate().eq(Cart::getUserId, userId).remove();
        return success ? R.success("清空成功") : R.error("清空失败");
    }
}

package com.flower.service;
import com.baomidou.mybatisplus.extension.service.IService;
import com.flower.entity.Cart;
import java.util.List;

public interface CartService extends IService<Cart> {
    List<Cart> listByUserId(Long userId);
    boolean addToCart(Long userId, Long productId, Integer count);
    boolean addCustomToCart(Long userId, String name, String image, java.math.BigDecimal price, Integer count);
    boolean updateCount(Long cartId, Integer count);
    boolean removeByUserIdAndProductIds(Long userId, List<Long> productIds);
}

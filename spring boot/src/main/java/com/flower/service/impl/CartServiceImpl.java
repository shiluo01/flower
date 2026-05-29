package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.Cart;
import com.flower.entity.FlowerProduct;
import com.flower.mapper.CartMapper;
import com.flower.service.CartService;
import com.flower.service.FlowerProductService;
import org.springframework.stereotype.Service;
import javax.annotation.Resource;
import java.util.List;

@Service
public class CartServiceImpl extends ServiceImpl<CartMapper, Cart> implements CartService {
    @Resource
    private FlowerProductService flowerProductService;

    @Override
    public List<Cart> listByUserId(Long userId) {
        return lambdaQuery().eq(Cart::getUserId, userId).list();
    }

    @Override
    public boolean addToCart(Long userId, Long productId, Integer count) {
        Cart exist = lambdaQuery()
                .eq(Cart::getUserId, userId)
                .eq(Cart::getProductId, productId)
                .one();
        if (exist != null) {
            exist.setCount(exist.getCount() + count);
            return updateById(exist);
        }
        FlowerProduct product = flowerProductService.getById(productId);
        if (product == null) {
            return false;
        }
        Cart cart = new Cart();
        cart.setUserId(userId);
        cart.setProductId(productId);
        cart.setProductName(product.getName());
        cart.setProductImage(product.getImage());
        cart.setPrice(product.getPrice());
        cart.setCount(count);
        cart.setSelected(1);
        return save(cart);
    }

    @Override
    public boolean addCustomToCart(Long userId, String name, String image, java.math.BigDecimal price, Integer count) {
        Cart cart = new Cart();
        cart.setUserId(userId);
        cart.setProductId(-1L);
        cart.setProductName(name);
        cart.setProductImage(image);
        cart.setPrice(price);
        cart.setCount(count);
        cart.setSelected(1);
        return save(cart);
    }

    @Override
    public boolean updateCount(Long cartId, Integer count) {
        Cart cart = getById(cartId);
        if (cart == null) {
            return false;
        }
        cart.setCount(count);
        return updateById(cart);
    }

    @Override
    public boolean removeByUserIdAndProductIds(Long userId, List<Long> productIds) {
        return lambdaUpdate()
                .eq(Cart::getUserId, userId)
                .in(Cart::getProductId, productIds)
                .remove();
    }
}

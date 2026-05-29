package com.flower.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.flower.entity.FlowerProduct;
import java.util.List;

public interface FlowerProductService extends IService<FlowerProduct> {
    // 商品列表（按分类）
    List<FlowerProduct> listByCategory(Long categoryId);
    // 商品列表（全部）
    List<FlowerProduct> listAll();
    // 推荐商品
    List<FlowerProduct> listRecommend();
    // 低库存商品
    List<FlowerProduct> listLowStock(Integer threshold);
}
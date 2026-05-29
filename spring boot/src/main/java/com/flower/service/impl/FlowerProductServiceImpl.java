package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.FlowerProduct;
import com.flower.mapper.FlowerProductMapper;
import com.flower.service.FlowerProductService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FlowerProductServiceImpl extends ServiceImpl<FlowerProductMapper, FlowerProduct> implements FlowerProductService {

    @Override
    public List<FlowerProduct> listByCategory(Long categoryId) {
        return lambdaQuery()
                .eq(FlowerProduct::getCategoryId, categoryId)
                .list();
    }

    // 补上缺失的 listAll 方法
    @Override
    public List<FlowerProduct> listAll() {
        // 查询所有商品
        return this.list();
    }

    @Override
    public List<FlowerProduct> listRecommend() {
        return lambdaQuery()
                .eq(FlowerProduct::getIsRecommend, 1)
                .list();
    }

    // 补上缺失的 listLowStock 方法
    @Override
    public List<FlowerProduct> listLowStock(Integer threshold) {
        return lambdaQuery()
                .lt(FlowerProduct::getStock, threshold)
                .list();
    }
}
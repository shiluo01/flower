package com.flower.mapper;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.flower.entity.FlowerProduct;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface FlowerProductMapper extends BaseMapper<FlowerProduct> {}
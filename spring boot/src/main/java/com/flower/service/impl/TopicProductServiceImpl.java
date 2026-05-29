package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.TopicProduct;
import com.flower.mapper.TopicProductMapper;
import com.flower.service.TopicProductService;
import org.springframework.stereotype.Service;

@Service
public class TopicProductServiceImpl extends ServiceImpl<TopicProductMapper, TopicProduct> implements TopicProductService {
}

package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.CustomMaterial;
import com.flower.mapper.CustomMaterialMapper;
import com.flower.service.CustomMaterialService;
import org.springframework.stereotype.Service;

@Service
public class CustomMaterialServiceImpl extends ServiceImpl<CustomMaterialMapper, CustomMaterial> implements CustomMaterialService {
}

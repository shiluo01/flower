package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.CustomScheme;
import com.flower.mapper.CustomSchemeMapper;
import com.flower.service.CustomSchemeService;
import org.springframework.stereotype.Service;

@Service
public class CustomSchemeServiceImpl extends ServiceImpl<CustomSchemeMapper, CustomScheme> implements CustomSchemeService {
}

package com.flower.mapper;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.flower.entity.Message;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MessageMapper extends BaseMapper<Message> {}

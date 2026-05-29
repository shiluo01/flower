package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.util.Date;

@Data
@TableName("topic_product")
public class TopicProduct {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long topicId;
    private Long productId;
    private Integer sort;
    private Date createTime;
}

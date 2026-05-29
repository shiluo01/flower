package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.util.Date;

@Data
@TableName("custom_scheme")
public class CustomScheme {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private String name;
    private String schemeData;
    private BigDecimal totalPrice;
    private String coverImage;
    private Integer status;
    private Date createTime;
    private Date updateTime;
}

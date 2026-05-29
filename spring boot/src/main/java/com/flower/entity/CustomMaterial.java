package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.util.Date;

@Data
@TableName("custom_material")
public class CustomMaterial {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String name;
    private String type;
    private String image;
    private BigDecimal price;
    private Integer stock;
    private Integer status;
    private Date createTime;
}

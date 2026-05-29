package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.util.Date;

@Data
@TableName("flower_product")
public class FlowerProduct {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String name;
    private Long categoryId;
    private BigDecimal price;
    private String image;
    private String images;
    private String description;
    private Integer stock;
    private Integer sales;
    private Integer isRecommend;
    private Integer status;
    private Date createTime;
    private Date updateTime;
}

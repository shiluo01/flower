package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.util.Date;

@Data
@TableName("statistics")
public class Statistics {
    @TableId(type = IdType.AUTO)
    private Long id;
    @TableField("date")
    private Date statDate;
    private Integer orderCount;
    private BigDecimal orderAmount;
    private Integer userCount;
    @TableField(exist = false)
    private Integer productSales;
    private Date createTime;
}

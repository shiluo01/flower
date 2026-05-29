package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.util.Date;

@Data
@TableName("delivery")
public class Delivery {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long orderId;
    private String method;
    private String deliveryNo;
    private String deliveryCompany;
    private Date deliveryTime;
    private String pickupAddress;
    private String pickupTime;
    private Integer status;
    private Date createTime;
}

package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.util.Date;

@Data
@TableName("store")
public class Store {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String name;
    private String address;
    private String phone;
    @TableField(exist = false)
    private String openTime;
    @TableField(exist = false)
    private String closeTime;
    @TableField(exist = false)
    private Double longitude;
    @TableField(exist = false)
    private Double latitude;
    private Integer status;
    private Date createTime;
}

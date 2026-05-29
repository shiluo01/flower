package com.flower.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.util.Date;

@Data
@TableName("topic")
public class Topic {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String title;
    private String cover;
    private String intro;
    private String banner;
    private Date startDate;
    private Date endDate;
    private Integer sort;
    private Integer status;
    private Date createTime;
}

package com.flower.entity;

import lombok.Data;

/**
 * 修改密码请求参数
 */
@Data
public class PasswordDTO {
    private String oldPassword;
    private String newPassword;
}

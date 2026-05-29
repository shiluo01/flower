package com.flower.entity;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 登录响应（包含 Token）
 */
@Data
@NoArgsConstructor
public class LoginVO {
    private Long id;
    private String username;
    private String nickname;
    private String token;

    public LoginVO(Long id, String username, String nickname, String token) {
        this.id = id;
        this.username = username;
        this.nickname = nickname;
        this.token = token;
    }
}

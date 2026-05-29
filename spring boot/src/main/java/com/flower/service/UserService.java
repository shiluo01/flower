package com.flower.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.flower.entity.LoginVO;
import com.flower.entity.User;

public interface UserService extends IService<User> {
    /**
     * 登录，返回包含 Token 的 LoginVO
     */
    LoginVO login(String username, String password);

    /**
     * 注册
     */
    boolean register(User user);

    /**
     * 更新个人资料（只更新非密码字段）
     */
    boolean updateProfile(User user);

    /**
     * 修改密码
     */
    boolean updatePassword(Long userId, String oldPassword, String newPassword);
}

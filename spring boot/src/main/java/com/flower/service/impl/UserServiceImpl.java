package com.flower.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.flower.entity.LoginVO;
import com.flower.entity.User;
import com.flower.mapper.UserMapper;
import com.flower.service.UserService;
import com.flower.util.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import javax.annotation.Resource;

@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    @Resource
    private PasswordEncoder passwordEncoder;

    @Resource
    private JwtUtil jwtUtil;

    @Override
    public LoginVO login(String username, String password) {
        // 先通过用户名查用户
        User user = lambdaQuery().eq(User::getUsername, username).one();
        if (user == null) {
            return null;
        }
        // BCrypt 密码比对
        if (!passwordEncoder.matches(password, user.getPassword())) {
            return null;
        }
        // 生成 JWT Token
        String token = jwtUtil.generateToken(user.getId(), user.getUsername());
        return new LoginVO(user.getId(), user.getUsername(), user.getNickname(), token);
    }

    @Override
    public boolean register(User user) {
        Long count = lambdaQuery().eq(User::getUsername, user.getUsername()).count();
        if (count > 0) {
            return false;
        }
        // 密码 BCrypt 加密后存储
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return save(user);
    }

    @Override
    public boolean updateProfile(User user) {
        // 禁止更新用户名和密码
        user.setUsername(null);
        user.setPassword(null);
        return updateById(user);
    }

    @Override
    public boolean updatePassword(Long userId, String oldPassword, String newPassword) {
        User user = getById(userId);
        if (user == null) {
            throw new RuntimeException("用户不存在");
        }
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("原密码错误");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        return updateById(user);
    }
}

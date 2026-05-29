package com.flower.controller;

import com.flower.entity.*;
import com.flower.service.UserService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import javax.validation.Valid;

@RestController
@RequestMapping("/user")
public class UserController {
    @Resource
    private UserService userService;

    /** 登录 - 返回 JWT Token */
    @PostMapping("/login")
    public R login(@Valid @RequestBody LoginDTO dto) {
        LoginVO vo = userService.login(dto.getUsername(), dto.getPassword());
        return vo == null ? R.error("用户名或密码错误") : R.success(vo);
    }

    /** 注册 */
    @PostMapping("/register")
    public R register(@Valid @RequestBody RegisterDTO dto) {
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(dto.getPassword());
        if (dto.getNickname() != null) user.setNickname(dto.getNickname());
        if (dto.getPhone() != null) user.setPhone(dto.getPhone());
        boolean success = userService.register(user);
        return success ? R.success("注册成功") : R.error("用户名已存在");
    }

    /** 获取当前用户信息 */
    @GetMapping("/info")
    public R info() {
        Long userId = CurrentUserHolder.get();
        User user = userService.getById(userId);
        if (user == null) return R.error("用户不存在");
        // 脱敏：不返回密码
        user.setPassword(null);
        return R.success(user);
    }

    /** 获取指定用户信息（兼容旧接口） */
    @GetMapping("/info/{id}")
    public R infoById(@PathVariable Long id) {
        User user = userService.getById(id);
        if (user != null) {
            user.setPassword(null);
        }
        return user == null ? R.error("用户不存在") : R.success(user);
    }

    /** 更新个人资料 */
    @PutMapping("/update")
    public R update(@RequestBody User user) {
        Long currentUserId = CurrentUserHolder.get();
        user.setId(currentUserId);
        user.setPassword(null);
        boolean success = userService.updateProfile(user);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    /** 修改密码 */
    @PutMapping("/password")
    public R updatePassword(@RequestBody PasswordDTO dto) {
        Long userId = CurrentUserHolder.get();
        try {
            userService.updatePassword(userId, dto.getOldPassword(), dto.getNewPassword());
            return R.success("密码修改成功");
        } catch (RuntimeException e) {
            return R.error(e.getMessage());
        }
    }
}

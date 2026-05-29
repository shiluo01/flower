package com.flower.controller;

import com.flower.entity.Permission;
import com.flower.entity.R;
import com.flower.entity.Role;
import com.flower.service.PermissionService;
import com.flower.service.RoleService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;

@RestController
@RequestMapping("/system/role")
public class RoleController {
    @Resource
    RoleService roleService;
    @Resource
    PermissionService permissionService;

    @GetMapping("/list")
    public R list() {
        return R.success(roleService.list());
    }

    @PostMapping("/save")
    public R save(@RequestBody Role role) {
        boolean success = roleService.save(role);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody Role role) {
        boolean success = roleService.updateById(role);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = roleService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }

    @GetMapping("/permission/list")
    public R permissionList() {
        return R.success(permissionService.list());
    }

    @PostMapping("/permission/save")
    public R permissionSave(@RequestBody Permission permission) {
        boolean success = permissionService.save(permission);
        return success ? R.success("保存成功") : R.error("保存失败");
    }
}

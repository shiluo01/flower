package com.flower.controller;

import com.flower.entity.CustomScheme;
import com.flower.entity.R;
import com.flower.service.CustomSchemeService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/custom/scheme")
public class CustomSchemeController {
    @Resource
    CustomSchemeService customSchemeService;

    @GetMapping("/list")
    public R list() {
        Long userId = CurrentUserHolder.get();
        List<CustomScheme> list = customSchemeService.lambdaQuery()
                .eq(CustomScheme::getUserId, userId).list();
        return R.success(list);
    }

    /** 兼容旧接口：/list/{userId} */
    @GetMapping("/list/{userId}")
    public R listByUserId(@PathVariable Long userId) {
        List<CustomScheme> list = customSchemeService.lambdaQuery()
                .eq(CustomScheme::getUserId, userId).list();
        return R.success(list);
    }

    @PostMapping("/save")
    public R save(@RequestBody CustomScheme scheme) {
        scheme.setUserId(CurrentUserHolder.get());
        boolean success = customSchemeService.save(scheme);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody CustomScheme scheme) {
        boolean success = customSchemeService.updateById(scheme);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = customSchemeService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }
}

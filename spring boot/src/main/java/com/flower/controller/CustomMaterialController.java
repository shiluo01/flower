package com.flower.controller;

import com.flower.entity.CustomMaterial;
import com.flower.entity.R;
import com.flower.service.CustomMaterialService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/custom/material")
public class CustomMaterialController {
    @Resource
    CustomMaterialService customMaterialService;

    @GetMapping("/list")
    public R list(@RequestParam(required = false) String type) {
        List<CustomMaterial> list;
        if (type != null && !type.isEmpty()) {
            list = customMaterialService.lambdaQuery().eq(CustomMaterial::getType, type).list();
        } else {
            list = customMaterialService.list();
        }
        return R.success(list);
    }

    @PostMapping("/save")
    public R save(@RequestBody CustomMaterial material) {
        boolean success = customMaterialService.save(material);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody CustomMaterial material) {
        boolean success = customMaterialService.updateById(material);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = customMaterialService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }
}

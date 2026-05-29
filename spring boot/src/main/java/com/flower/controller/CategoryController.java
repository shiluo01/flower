package com.flower.controller;

import com.flower.entity.Category;
import com.flower.entity.R;
import com.flower.service.CategoryService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/category")
public class CategoryController {
    @Resource
    CategoryService categoryService;

    @GetMapping("/list")
    public R list() {
        List<Category> list = categoryService.list();
        return R.success(list);
    }

    @GetMapping("/tree")
    public R tree() {
        List<Category> all = categoryService.list();
        return R.success(all);
    }

    @PostMapping("/save")
    public R save(@RequestBody Category category) {
        boolean success = categoryService.save(category);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody Category category) {
        boolean success = categoryService.updateById(category);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = categoryService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }
}

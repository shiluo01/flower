package com.flower.controller;

import com.flower.entity.FlowerProduct;
import com.flower.entity.R;
import com.flower.service.FlowerProductService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/product")
public class ProductController {
    @Resource
    FlowerProductService service;

    @GetMapping("/list")
    public R list(@RequestParam(required = false) Long categoryId) {
        List<FlowerProduct> list;
        if (categoryId != null) {
            list = service.listByCategory(categoryId);
        } else {
            list = service.listAll();
        }
        return R.success(list);
    }

    @GetMapping("/recommend")
    public R recommend() {
        return R.success(service.listRecommend());
    }

    @GetMapping("/lowStock")
    public R lowStock(@RequestParam(defaultValue = "10") Integer threshold) {
        return R.success(service.listLowStock(threshold));
    }

    @GetMapping("/detail/{id}")
    public R detail(@PathVariable Long id) {
        FlowerProduct product = service.getById(id);
        return product == null ? R.error("商品不存在") : R.success(product);
    }

    @PostMapping("/save")
    public R save(@RequestBody FlowerProduct product) {
        boolean success = service.save(product);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody FlowerProduct product) {
        boolean success = service.updateById(product);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = service.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }
}

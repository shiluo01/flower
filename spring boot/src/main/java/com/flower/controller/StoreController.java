package com.flower.controller;

import com.flower.entity.R;
import com.flower.entity.Store;
import com.flower.service.StoreService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;

@RestController
@RequestMapping("/store")
public class StoreController {
    @Resource
    StoreService storeService;

    @GetMapping("/list")
    public R list() {
        return R.success(storeService.list());
    }

    @GetMapping("/detail/{id}")
    public R detail(@PathVariable Long id) {
        Store store = storeService.getById(id);
        return store == null ? R.error("门店不存在") : R.success(store);
    }

    @PostMapping("/save")
    public R save(@RequestBody Store store) {
        boolean success = storeService.save(store);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody Store store) {
        boolean success = storeService.updateById(store);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = storeService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }
}

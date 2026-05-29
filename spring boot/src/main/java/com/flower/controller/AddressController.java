package com.flower.controller;

import com.flower.entity.Address;
import com.flower.entity.R;
import com.flower.service.AddressService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/address")
public class AddressController {
    @Resource
    AddressService addressService;

    @GetMapping("/list")
    public R list() {
        Long userId = CurrentUserHolder.get();
        List<Address> list = addressService.lambdaQuery().eq(Address::getUserId, userId).list();
        return R.success(list);
    }

    /** 兼容旧接口：/list/{userId} */
    @GetMapping("/list/{userId}")
    public R listByUserId(@PathVariable Long userId) {
        List<Address> list = addressService.lambdaQuery().eq(Address::getUserId, userId).list();
        return R.success(list);
    }

    @PostMapping("/save")
    public R save(@RequestBody Address address) {
        address.setUserId(CurrentUserHolder.get());
        if (address.getIsDefault() != null && address.getIsDefault() == 1) {
            addressService.lambdaUpdate()
                    .eq(Address::getUserId, address.getUserId())
                    .set(Address::getIsDefault, 0).update();
        }
        boolean success = addressService.save(address);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody Address address) {
        address.setUserId(CurrentUserHolder.get());
        if (address.getIsDefault() != null && address.getIsDefault() == 1) {
            addressService.lambdaUpdate()
                    .eq(Address::getUserId, address.getUserId())
                    .set(Address::getIsDefault, 0).update();
        }
        boolean success = addressService.updateById(address);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        boolean success = addressService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }
}

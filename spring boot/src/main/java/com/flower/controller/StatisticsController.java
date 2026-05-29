package com.flower.controller;

import com.flower.entity.R;
import com.flower.entity.Statistics;
import com.flower.service.StatisticsService;
import com.flower.service.OrdersService;
import com.flower.service.UserService;
import com.flower.service.FlowerProductService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/statistics")
public class StatisticsController {
    @Resource
    StatisticsService statisticsService;
    @Resource
    OrdersService ordersService;
    @Resource
    UserService userService;
    @Resource
    FlowerProductService flowerProductService;

    @GetMapping("/dashboard")
    public R dashboard() {
        Map<String, Object> data = new HashMap<>();
        data.put("orderCount", ordersService.count());
        data.put("userCount", userService.count());
        data.put("productCount", flowerProductService.count());
        return R.success(data);
    }

    @GetMapping("/list")
    public R list() {
        return R.success(statisticsService.list());
    }
}

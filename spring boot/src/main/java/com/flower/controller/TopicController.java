package com.flower.controller;

import com.flower.entity.FlowerProduct;
import com.flower.entity.R;
import com.flower.entity.Topic;
import com.flower.entity.TopicProduct;
import com.flower.service.FlowerProductService;
import com.flower.service.TopicProductService;
import com.flower.service.TopicService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/topic")
public class TopicController {
    @Resource
    TopicService topicService;
    @Resource
    TopicProductService topicProductService;
    @Resource
    FlowerProductService flowerProductService;

    @GetMapping("/list")
    public R list() {
        List<Topic> list = topicService.list();
        return R.success(list);
    }

    @GetMapping("/detail/{id}")
    public R detail(@PathVariable Long id) {
        Topic topic = topicService.getById(id);
        return topic == null ? R.error("专题不存在") : R.success(topic);
    }

    @PostMapping("/save")
    public R save(@RequestBody Topic topic) {
        boolean success = topicService.save(topic);
        return success ? R.success("保存成功") : R.error("保存失败");
    }

    @PutMapping("/update")
    public R update(@RequestBody Topic topic) {
        boolean success = topicService.updateById(topic);
        return success ? R.success("更新成功") : R.error("更新失败");
    }

    @DeleteMapping("/delete/{id}")
    public R delete(@PathVariable Long id) {
        topicProductService.lambdaUpdate().eq(TopicProduct::getTopicId, id).remove();
        boolean success = topicService.removeById(id);
        return success ? R.success("删除成功") : R.error("删除失败");
    }

    @GetMapping("/products/{topicId}")
    public R topicProducts(@PathVariable Long topicId) {
        List<TopicProduct> tpList = topicProductService.lambdaQuery()
                .eq(TopicProduct::getTopicId, topicId).list();
        List<FlowerProduct> products = new ArrayList<>();
        for (TopicProduct tp : tpList) {
            FlowerProduct p = flowerProductService.getById(tp.getProductId());
            if (p != null) products.add(p);
        }
        return R.success(products);
    }

    @PostMapping("/product/add")
    public R addTopicProduct(@RequestBody TopicProduct topicProduct) {
        boolean success = topicProductService.save(topicProduct);
        return success ? R.success("添加成功") : R.error("添加失败");
    }

    @DeleteMapping("/product/remove/{id}")
    public R removeTopicProduct(@PathVariable Long id) {
        boolean success = topicProductService.removeById(id);
        return success ? R.success("移除成功") : R.error("移除失败");
    }
}

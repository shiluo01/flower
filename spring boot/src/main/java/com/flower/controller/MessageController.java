package com.flower.controller;

import com.flower.entity.Message;
import com.flower.entity.R;
import com.flower.service.MessageService;
import com.flower.util.CurrentUserHolder;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/message")
public class MessageController {
    @Resource
    MessageService messageService;

    @GetMapping("/list")
    public R list() {
        Long userId = CurrentUserHolder.get();
        List<Message> list = messageService.lambdaQuery()
                .eq(Message::getUserId, userId)
                .orderByDesc(Message::getCreateTime).list();
        return R.success(list);
    }

    /** 兼容旧接口：/list/{userId} */
    @GetMapping("/list/{userId}")
    public R listByUserId(@PathVariable Long userId) {
        List<Message> list = messageService.lambdaQuery()
                .eq(Message::getUserId, userId)
                .orderByDesc(Message::getCreateTime).list();
        return R.success(list);
    }

    @PostMapping("/send")
    public R send(@RequestBody Message message) {
        message.setIsRead(0);
        boolean success = messageService.save(message);
        return success ? R.success("发送成功") : R.error("发送失败");
    }

    @PutMapping("/read")
    public R read(@RequestBody Map<String, Object> params) {
        Long id = Long.valueOf(params.get("id").toString());
        Message msg = messageService.getById(id);
        if (msg != null) {
            msg.setIsRead(1);
            messageService.updateById(msg);
        }
        return R.success("已读");
    }

    @PutMapping("/readAll")
    public R readAll() {
        Long userId = CurrentUserHolder.get();
        messageService.lambdaUpdate()
                .eq(Message::getUserId, userId)
                .set(Message::getIsRead, 1).update();
        return R.success("全部已读");
    }

    /** 兼容旧接口：/readAll/{userId} */
    @PutMapping("/readAll/{userId}")
    public R readAllByUserId(@PathVariable Long userId) {
        messageService.lambdaUpdate()
                .eq(Message::getUserId, userId)
                .set(Message::getIsRead, 1).update();
        return R.success("全部已读");
    }

    @GetMapping("/unread")
    public R unread() {
        Long userId = CurrentUserHolder.get();
        Long count = messageService.lambdaQuery()
                .eq(Message::getUserId, userId)
                .eq(Message::getIsRead, 0).count();
        return R.success(count);
    }

    /** 兼容旧接口：/unread/{userId} */
    @GetMapping("/unread/{userId}")
    public R unreadByUserId(@PathVariable Long userId) {
        Long count = messageService.lambdaQuery()
                .eq(Message::getUserId, userId)
                .eq(Message::getIsRead, 0).count();
        return R.success(count);
    }
}

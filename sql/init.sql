-- =============================================
-- 花束定制与接单系统 - 数据库初始化脚本
-- 数据库: flower_order_system
-- =============================================

-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS flower_order_system
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;
USE flower_order_system;

-- ==================== 用户模块 ====================

-- 用户表
CREATE TABLE IF NOT EXISTS `user` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '用户ID',
    `username` VARCHAR(50) NOT NULL COMMENT '用户名',
    `password` VARCHAR(255) NOT NULL COMMENT '密码（BCrypt加密）',
    `nickname` VARCHAR(50) DEFAULT NULL COMMENT '昵称',
    `phone` VARCHAR(20) DEFAULT NULL COMMENT '手机号',
    `email` VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
    `avatar` VARCHAR(255) DEFAULT NULL COMMENT '头像URL',
    `gender` TINYINT DEFAULT 0 COMMENT '性别 0-未知 1-男 2-女',
    `level` INT DEFAULT 1 COMMENT '会员等级',
    `points` INT DEFAULT 0 COMMENT '积分',
    `status` INT DEFAULT 1 COMMENT '状态 1-正常 0-禁用',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 角色表
CREATE TABLE IF NOT EXISTS `role` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(50) NOT NULL COMMENT '角色名',
    `description` VARCHAR(200) DEFAULT NULL,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色表';

-- 权限表
CREATE TABLE IF NOT EXISTS `permission` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(50) NOT NULL COMMENT '权限名',
    `code` VARCHAR(100) DEFAULT NULL COMMENT '权限编码',
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='权限表';


-- ==================== 商品模块 ====================

-- 商品分类表
CREATE TABLE IF NOT EXISTS `category` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '分类ID',
    `name` VARCHAR(50) NOT NULL COMMENT '分类名称',
    `parent_id` BIGINT DEFAULT 0 COMMENT '父分类ID，0表示顶级',
    `sort` INT DEFAULT 0 COMMENT '排序',
    `icon` VARCHAR(255) DEFAULT NULL COMMENT '图标',
    `status` INT DEFAULT 1 COMMENT '状态 1-启用 0-禁用',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品分类表';

-- 花束产品表
CREATE TABLE IF NOT EXISTS `flower_product` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '产品ID',
    `name` VARCHAR(100) NOT NULL COMMENT '产品名称',
    `category_id` BIGINT DEFAULT NULL COMMENT '分类ID',
    `price` DECIMAL(10,2) NOT NULL COMMENT '价格',
    `image` VARCHAR(255) DEFAULT NULL COMMENT '主图',
    `images` TEXT DEFAULT NULL COMMENT '多图，JSON数组',
    `description` TEXT DEFAULT NULL COMMENT '描述',
    `stock` INT DEFAULT 0 COMMENT '库存',
    `sales` INT DEFAULT 0 COMMENT '销量',
    `is_recommend` TINYINT DEFAULT 0 COMMENT '是否推荐 0-否 1-是',
    `status` INT DEFAULT 1 COMMENT '状态 1-上架 0-下架',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_category` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='花束产品表';

-- 专题活动表
CREATE TABLE IF NOT EXISTS `topic` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '专题ID',
    `title` VARCHAR(100) NOT NULL COMMENT '专题标题',
    `cover` VARCHAR(255) DEFAULT NULL COMMENT '封面图',
    `intro` VARCHAR(500) DEFAULT NULL COMMENT '简介',
    `banner` VARCHAR(255) DEFAULT NULL COMMENT 'Banner图',
    `start_date` DATETIME DEFAULT NULL COMMENT '开始日期',
    `end_date` DATETIME DEFAULT NULL COMMENT '结束日期',
    `sort` INT DEFAULT 0 COMMENT '排序',
    `status` INT DEFAULT 1 COMMENT '状态 1-启用 0-禁用',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='专题活动表';

-- 专题关联产品表
CREATE TABLE IF NOT EXISTS `topic_product` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `topic_id` BIGINT NOT NULL COMMENT '专题ID',
    `product_id` BIGINT NOT NULL COMMENT '产品ID',
    `sort` INT DEFAULT 0 COMMENT '排序',
    PRIMARY KEY (`id`),
    KEY `idx_topic` (`topic_id`),
    KEY `idx_product` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='专题关联产品表';


-- ==================== 交易模块 ====================

-- 购物车表
CREATE TABLE IF NOT EXISTS `cart` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '购物车ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `product_id` BIGINT NOT NULL COMMENT '产品ID',
    `product_name` VARCHAR(100) DEFAULT NULL COMMENT '产品名称(冗余)',
    `product_image` VARCHAR(255) DEFAULT NULL COMMENT '产品图片(冗余)',
    `price` DECIMAL(10,2) NOT NULL COMMENT '加入时单价',
    `count` INT DEFAULT 1 COMMENT '数量',
    `selected` TINYINT DEFAULT 1 COMMENT '是否选中 0-否 1-是',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='购物车表';

-- 订单表
CREATE TABLE IF NOT EXISTS `orders` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '订单ID',
    `order_no` VARCHAR(32) NOT NULL COMMENT '订单号',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `total_amount` DECIMAL(10,2) NOT NULL COMMENT '商品总金额',
    `pay_amount` DECIMAL(10,2) NOT NULL COMMENT '实付金额',
    `discount_amount` DECIMAL(10,2) DEFAULT 0 COMMENT '优惠金额',
    `status` TINYINT DEFAULT 0 COMMENT '状态 0-待付款 1-待发货 2-备货中 3-配送中 4-已完成 5-已取消',
    `receiver_name` VARCHAR(50) DEFAULT NULL COMMENT '收货人',
    `receiver_phone` VARCHAR(20) DEFAULT NULL COMMENT '收货电话',
    `receiver_address` VARCHAR(255) DEFAULT NULL COMMENT '收货地址',
    `delivery_method` VARCHAR(50) DEFAULT NULL COMMENT '配送方式',
    `remark` VARCHAR(500) DEFAULT NULL COMMENT '备注',
    `cancel_reason` VARCHAR(200) DEFAULT NULL COMMENT '取消原因',
    `pay_time` DATETIME DEFAULT NULL COMMENT '支付时间',
    `delivery_time` DATETIME DEFAULT NULL COMMENT '发货时间',
    `receive_time` DATETIME DEFAULT NULL COMMENT '收货时间',
    `close_time` DATETIME DEFAULT NULL COMMENT '关闭时间',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_order_no` (`order_no`),
    KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

-- 订单明细表
CREATE TABLE IF NOT EXISTS `order_item` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '明细ID',
    `order_id` BIGINT NOT NULL COMMENT '订单ID',
    `product_id` BIGINT NOT NULL COMMENT '产品ID',
    `product_name` VARCHAR(100) DEFAULT NULL COMMENT '产品名称',
    `product_image` VARCHAR(255) DEFAULT NULL COMMENT '产品图片',
    `price` DECIMAL(10,2) NOT NULL COMMENT '单价',
    `count` INT NOT NULL COMMENT '数量',
    `subtotal` DECIMAL(10,2) NOT NULL COMMENT '小计',
    PRIMARY KEY (`id`),
    KEY `idx_order` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单明细表';

-- 收货地址表
CREATE TABLE IF NOT EXISTS `address` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '地址ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `receiver_name` VARCHAR(50) NOT NULL COMMENT '收货人',
    `receiver_phone` VARCHAR(20) NOT NULL COMMENT '收货电话',
    `province` VARCHAR(50) DEFAULT NULL COMMENT '省',
    `city` VARCHAR(50) DEFAULT NULL COMMENT '市',
    `district` VARCHAR(50) DEFAULT NULL COMMENT '区',
    `detail` VARCHAR(200) NOT NULL COMMENT '详细地址',
    `is_default` TINYINT DEFAULT 0 COMMENT '是否默认 0-否 1-是',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收货地址表';

-- 支付记录表
CREATE TABLE IF NOT EXISTS `payment` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '支付ID',
    `order_id` BIGINT NOT NULL COMMENT '订单ID',
    `pay_no` VARCHAR(32) NOT NULL COMMENT '支付流水号',
    `pay_method` INT DEFAULT 1 COMMENT '支付方式 1-微信 2-支付宝 3-银行卡',
    `amount` DECIMAL(10,2) NOT NULL COMMENT '支付金额',
    `status` INT DEFAULT 1 COMMENT '状态 1-成功 0-失败',
    `pay_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '支付时间',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_order` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='支付记录表';

-- 配送信息表
CREATE TABLE IF NOT EXISTS `delivery` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '配送ID',
    `order_id` BIGINT NOT NULL COMMENT '订单ID',
    `method` VARCHAR(50) DEFAULT 'express' COMMENT '配送方式',
    `delivery_no` VARCHAR(100) DEFAULT NULL COMMENT '快递单号',
    `delivery_company` VARCHAR(50) DEFAULT NULL COMMENT '快递公司',
    `delivery_time` DATETIME DEFAULT NULL COMMENT '发货时间',
    `pickup_address` VARCHAR(255) DEFAULT NULL COMMENT '自提地址',
    `pickup_time` DATETIME DEFAULT NULL COMMENT '自提时间',
    `status` INT DEFAULT 0 COMMENT '状态',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_order` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='配送信息表';

-- 退款记录表
CREATE TABLE IF NOT EXISTS `refund` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '退款ID',
    `order_id` BIGINT NOT NULL COMMENT '订单ID',
    `refund_no` VARCHAR(32) NOT NULL COMMENT '退款单号',
    `amount` DECIMAL(10,2) NOT NULL COMMENT '退款金额',
    `reason` VARCHAR(200) DEFAULT NULL COMMENT '退款原因',
    `status` INT DEFAULT 0 COMMENT '状态 0-待处理 1-同意 2-拒绝 3-完成',
    `refund_time` DATETIME DEFAULT NULL COMMENT '退款时间',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_order` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='退款记录表';


-- ==================== 评价 & 消息 ====================

-- 评价表
CREATE TABLE IF NOT EXISTS `review` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '评价ID',
    `order_id` BIGINT DEFAULT NULL COMMENT '订单ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `product_id` BIGINT NOT NULL COMMENT '产品ID',
    `content` TEXT COMMENT '评价内容',
    `images` TEXT DEFAULT NULL COMMENT '图片，JSON数组',
    `rating` INT DEFAULT 5 COMMENT '评分 1-5',
    `status` INT DEFAULT 1 COMMENT '状态 1-正常 0-隐藏',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_product` (`product_id`),
    KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评价表';

-- 消息通知表
CREATE TABLE IF NOT EXISTS `message` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '消息ID',
    `user_id` BIGINT NOT NULL COMMENT '接收用户ID',
    `title` VARCHAR(100) NOT NULL COMMENT '标题',
    `content` TEXT DEFAULT NULL COMMENT '内容',
    `type` VARCHAR(50) DEFAULT 'system' COMMENT '类型 system/order/promotion',
    `is_read` TINYINT DEFAULT 0 COMMENT '是否已读 0-未读 1-已读',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='消息通知表';


-- ==================== 定制模块 ====================

-- 定制素材表
CREATE TABLE IF NOT EXISTS `custom_material` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '素材ID',
    `name` VARCHAR(100) NOT NULL COMMENT '素材名称',
    `type` VARCHAR(50) NOT NULL COMMENT '类型 flower/ribbon/package/accessory',
    `image` VARCHAR(255) DEFAULT NULL COMMENT '图片',
    `price` DECIMAL(10,2) DEFAULT 0 COMMENT '价格',
    `stock` INT DEFAULT 0 COMMENT '库存',
    `status` INT DEFAULT 1 COMMENT '状态 1-启用 0-禁用',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='定制素材表';

-- 定制方案表
CREATE TABLE IF NOT EXISTS `custom_scheme` (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '方案ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `name` VARCHAR(100) NOT NULL COMMENT '方案名称',
    `scheme_data` TEXT DEFAULT NULL COMMENT '方案数据（JSON）',
    `total_price` DECIMAL(10,2) DEFAULT 0 COMMENT '总价',
    `cover_image` VARCHAR(255) DEFAULT NULL COMMENT '封面图',
    `status` INT DEFAULT 1 COMMENT '状态',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='定制方案表';


-- ==================== 统计 & 门店 ====================

-- 统计表
CREATE TABLE IF NOT EXISTS `statistics` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `date` DATE NOT NULL COMMENT '统计日期',
    `order_count` INT DEFAULT 0 COMMENT '订单数',
    `order_amount` DECIMAL(10,2) DEFAULT 0 COMMENT '订单金额',
    `user_count` INT DEFAULT 0 COMMENT '新增用户',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_date` (`date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='统计表';

-- 门店表
CREATE TABLE IF NOT EXISTS `store` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL COMMENT '门店名称',
    `address` VARCHAR(255) DEFAULT NULL COMMENT '地址',
    `phone` VARCHAR(20) DEFAULT NULL COMMENT '电话',
    `status` INT DEFAULT 1 COMMENT '状态',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='门店表';


-- ==================== 初始化测试数据 ====================

-- 插入商品分类
INSERT INTO `category` (`name`, `parent_id`, `sort`) VALUES
('鲜花花束', 0, 1),
('永生花', 0, 2),
('花盒', 0, 3),
('开业花篮', 0, 4);

-- 插入花束产品
INSERT INTO `flower_product` (`name`, `category_id`, `price`, `image`, `description`, `stock`, `sales`, `is_recommend`) VALUES
('浪漫红玫瑰', 1, 299.00, '/images/1.jpg', '99朵精选红玫瑰，表达最炽热的爱意', 50, 320, 1),
('粉色佳人', 1, 259.00, '/images/2.jpg', '粉色玫瑰搭配满天星，温柔浪漫', 30, 210, 1),
('向日葵之歌', 1, 199.00, '/images/3.jpg', '明亮向日葵，阳光与希望', 40, 180, 1),
('紫色梦幻', 1, 329.00, '/images/4.jpg', '紫色玫瑰与绣球，优雅高贵', 20, 150, 0),
('清新百合', 1, 279.00, '/images/5.jpg', '白色百合花束，纯洁高雅', 35, 190, 1),
('蓝色妖姬', 2, 399.00, '/images/6.jpg', '永生蓝色玫瑰，永不凋谢的爱', 25, 280, 1),
('小熊花盒', 3, 189.00, '/images/7.jpg', '精致花盒搭配可爱小熊', 45, 350, 1),
('开业大吉', 4, 599.00, '/images/8.jpg', '大型开业花篮，喜庆大气', 10, 60, 0),
('满天星辰', 1, 239.00, '/images/9.jpg', '满天星搭配粉玫瑰，如梦如幻', 35, 165, 1),
('暖阳花束', 1, 269.00, '/images/10.jpg', '橙色系花束，温暖治愈', 28, 140, 1),
('薰衣草之恋', 2, 359.00, '/images/11.jpg', '薰衣草永生花，浪漫紫色海洋', 22, 195, 1),
('香槟玫瑰', 1, 319.00, '/images/12.jpg', '高级感香槟色玫瑰，优雅知性', 25, 230, 1),
('甜蜜花盒', 3, 219.00, '/images/13.jpg', '圆形花盒，甜蜜惊喜', 40, 310, 1),
('彩虹之约', 1, 289.00, '/images/14.jpg', '七色花束，缤纷绚烂', 30, 175, 1),
('白月光', 2, 369.00, '/images/15.jpg', '纯白永生花，圣洁高贵', 18, 120, 1),
('田园小憩', 1, 189.00, '/images/16.jpg', '田园风格小花束，清新自然', 45, 260, 1),
('爱之礼赞', 1, 349.00, '/images/17.jpg', '大红玫瑰礼盒装，浓情蜜意', 20, 285, 1),
('绣球花园', 1, 259.00, '/images/18.jpg', '大朵绣球花束，饱满丰盈', 30, 155, 1),
('精致花篮', 4, 499.00, '/images/19.jpg', '中型开业花篮，精致体面', 15, 75, 0),
('郁金香语', 1, 279.00, '/images/20.jpg', '荷兰郁金香，高贵典雅', 25, 200, 1),
('粉色泡泡', 3, 179.00, '/images/21.jpg', '粉色心形花盒，少女心爆棚', 50, 380, 1),
('星河万里', 1, 309.00, '/images/22.jpg', '蓝色系花束，深邃浪漫', 22, 145, 1),
('玫瑰物语', 2, 389.00, '/images/23.jpg', '永生玫瑰玻璃罩，珍藏永恒', 15, 170, 1),
('康乃馨之爱', 1, 219.00, '/images/24.jpg', '温馨康乃馨花束，感恩母爱', 40, 240, 1),
('雏菊物语', 1, 169.00, '/images/25.jpg', '清新小雏菊，简单美好', 50, 290, 1),
('花漾年华', 1, 239.00, '/images/26.jpg', '混搭花束，青春活力', 35, 185, 1),
('倾城之恋', 1, 399.00, '/images/27.jpg', '99朵粉玫瑰，倾城之恋', 18, 305, 1);

-- 插入专题
INSERT INTO `topic` (`title`, `cover`, `intro`, `status`) VALUES
('520情人节专题', '/topic/520.jpg', '用花语诉说爱意，520精选花束', 1),
('毕业季花束', '/topic/graduate.jpg', '献给即将毕业的你，前程似锦', 1);

-- 插入定制素材
INSERT INTO `custom_material` (`name`, `type`, `price`, `stock`) VALUES
('红玫瑰', 'flower', 5.00, 200),
('粉玫瑰', 'flower', 6.00, 150),
('白玫瑰', 'flower', 5.50, 180),
('向日葵', 'flower', 7.00, 100),
('紫色丝带', 'ribbon', 3.00, 300),
('粉色丝带', 'ribbon', 3.00, 300),
('牛皮纸包装', 'package', 8.00, 200),
('透明包装纸', 'package', 5.00, 250),
('小熊玩偶', 'accessory', 15.00, 50),
('贺卡', 'accessory', 3.00, 500);

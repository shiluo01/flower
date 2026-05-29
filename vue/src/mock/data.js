// ==================== 静态数据（不依赖后端/数据库） ====================

// 商品分类
export const categories = [
  { id: 1, name: '鲜花花束', parentId: 0, sort: 1 },
  { id: 2, name: '永生花', parentId: 0, sort: 2 },
  { id: 4, name: '花篮', parentId: 0, sort: 4 }
]

// 产品数据（鲜花花束39个 + 永生花15个 + 花篮20个）
export const products = [
  { id: 1,  name: '紫色梦幻', categoryId: 1, price: 299.00, image: '/images/1.jpg',  images: null, description: '99朵精选红玫瑰，表达最炽热的爱意',          stock: 50, sales: 320, isRecommend: 1, status: 1 },
  { id: 2,  name: '粉色佳人',   categoryId: 1, price: 259.00, image: '/images/2.jpg',  images: null, description: '粉色玫瑰搭配满天星，温柔浪漫',              stock: 30, sales: 210, isRecommend: 1, status: 1 },
  { id: 3,  name: '向日葵之歌', categoryId: 1, price: 199.00, image: '/images/3.jpg',  images: null, description: '明亮向日葵，阳光与希望',                  stock: 40, sales: 180, isRecommend: 1, status: 1 },
  { id: 4,  name: '浪漫红玫瑰',   categoryId: 1, price: 329.00, image: '/images/4.jpg',  images: null, description: '紫色玫瑰与绣球，优雅高贵',                stock: 20, sales: 150, isRecommend: 0, status: 1 },
  { id: 5,  name: '清新百合',   categoryId: 1, price: 279.00, image: '/images/5.jpg',  images: null, description: '白色百合花束，纯洁高雅',                  stock: 35, sales: 190, isRecommend: 1, status: 1 },
  { id: 6,  name: '蓝色有钱花',   categoryId: 2, price: 399.00, image: '/images/蓝色有钱花.jpg',  images: null, description: '永生蓝色玫瑰，永不凋谢的爱',              stock: 25, sales: 280, isRecommend: 1, status: 1 },
  { id: 7,  name: '小熊花盒',   categoryId: 1, price: 189.00, image: '/images/7.jpg',  images: null, description: '精致花盒搭配可爱小熊',                    stock: 45, sales: 350, isRecommend: 1, status: 1 },
  { id: 8,  name: '开业大吉',   categoryId: 4, price: 599.00, image: '/images/开业大吉.jpg',  images: null, description: '大型开业花篮，喜庆大气',                  stock: 10, sales: 60,  isRecommend: 0, status: 1 },
  { id: 9,  name: '满天星辰',   categoryId: 1, price: 239.00, image: '/images/9.jpg',  images: null, description: '满天星搭配粉玫瑰，如梦如幻',              stock: 35, sales: 165, isRecommend: 1, status: 1 },
  { id: 10, name: '暖阳花束',   categoryId: 1, price: 269.00, image: '/images/10.jpg', images: null, description: '橙色系花束，温暖治愈',                      stock: 28, sales: 140, isRecommend: 1, status: 1 },
  { id: 11, name: '碎冰蓝',     categoryId: 2, price: 359.00, image: '/images/碎冰蓝.jpg', images: null, description: '碎冰蓝永生花，清新浪漫紫色海洋',                stock: 22, sales: 195, isRecommend: 1, status: 1 },
  { id: 12, name: '香槟玫瑰',   categoryId: 1, price: 319.00, image: '/images/12.jpg', images: null, description: '高级感香槟色玫瑰，优雅知性',                stock: 25, sales: 230, isRecommend: 1, status: 1 },
  { id: 13, name: '甜蜜花盒',   categoryId: 1, price: 219.00, image: '/images/13.jpg', images: null, description: '圆形花盒，甜蜜惊喜',                          stock: 40, sales: 310, isRecommend: 1, status: 1 },
  { id: 14, name: '彩虹之约',   categoryId: 1, price: 289.00, image: '/images/14.jpg', images: null, description: '七色花束，缤纷绚烂',                          stock: 30, sales: 175, isRecommend: 1, status: 1 },
  { id: 15, name: '白日焰火',   categoryId: 2, price: 369.00, image: '/images/白日焰火.jpg', images: null, description: '纯白永生花，如白日焰火般绚烂',                stock: 18, sales: 120, isRecommend: 1, status: 1 },
  { id: 16, name: '田园小憩',   categoryId: 1, price: 189.00, image: '/images/16.jpg', images: null, description: '田园风格小花束，清新自然',                    stock: 45, sales: 260, isRecommend: 1, status: 1 },
  { id: 17, name: '爱之礼赞',   categoryId: 1, price: 349.00, image: '/images/17.jpg', images: null, description: '大红玫瑰礼盒装，浓情蜜意',                    stock: 20, sales: 285, isRecommend: 1, status: 1 },
  { id: 18, name: '绣球花园',   categoryId: 1, price: 259.00, image: '/images/18.jpg', images: null, description: '大朵绣球花束，饱满丰盈',                      stock: 30, sales: 155, isRecommend: 1, status: 1 },
  { id: 19, name: '精致花篮',   categoryId: 4, price: 499.00, image: '/images/19.jpg', images: null, description: '中型开业花篮，精致体面',                      stock: 15, sales: 75,  isRecommend: 0, status: 1 },
  { id: 20, name: '郁金香语',   categoryId: 1, price: 279.00, image: '/images/20.jpg', images: null, description: '荷兰郁金香，高贵典雅',                        stock: 25, sales: 200, isRecommend: 1, status: 1 },
  { id: 21, name: '粉色泡泡',   categoryId: 1, price: 179.00, image: '/images/21.jpg', images: null, description: '粉色心形花盒，少女心爆棚',                    stock: 50, sales: 380, isRecommend: 1, status: 1 },
  { id: 22, name: '星河万里',   categoryId: 1, price: 309.00, image: '/images/22.jpg', images: null, description: '蓝色系花束，深邃浪漫',                        stock: 22, sales: 145, isRecommend: 1, status: 1 },
  { id: 23, name: '造梦师',     categoryId: 2, price: 389.00, image: '/images/造梦师.jpg', images: null, description: '永生玫瑰玻璃罩，珍藏永恒',                  stock: 15, sales: 170, isRecommend: 1, status: 1 },
  { id: 24, name: '康乃馨之爱', categoryId: 1, price: 219.00, image: '/images/24.jpg', images: null, description: '温馨康乃馨花束，感恩母爱',                    stock: 40, sales: 240, isRecommend: 1, status: 1 },
  { id: 25, name: '雏菊物语',   categoryId: 1, price: 169.00, image: '/images/25.jpg', images: null, description: '清新小雏菊，简单美好',                        stock: 50, sales: 290, isRecommend: 1, status: 1 },
  { id: 26, name: '花漾年华',   categoryId: 1, price: 239.00, image: '/images/26.jpg', images: null, description: '混搭花束，青春活力',                          stock: 35, sales: 185, isRecommend: 1, status: 1 },
  { id: 27, name: '倾城之恋',   categoryId: 1, price: 399.00, image: '/images/27.jpg', images: null, description: '99朵粉玫瑰，倾城之恋',                      stock: 18, sales: 305, isRecommend: 1, status: 1 },
  // ========== 开业花篮（19个） ==========
  { id: 28, name: '白雪公主',   categoryId: 4, price: 499.00, image: '/images/白雪公主.jpg', images: null, description: '纯白色系开业花篮，纯洁高雅',          stock: 15, sales: 85,  isRecommend: 1, status: 1 },
  { id: 29, name: '财源滚滚',   categoryId: 4, price: 699.00, image: '/images/财源滚滚.jpg', images: null, description: '金色系开业花篮，寓意财源广进',          stock: 12, sales: 130, isRecommend: 1, status: 1 },
  { id: 30, name: '春日暖阳',   categoryId: 4, price: 559.00, image: '/images/春日暖阳.jpg', images: null, description: '橙黄暖色系花篮，如春日阳光般温暖',      stock: 18, sales: 72,  isRecommend: 0, status: 1 },
  { id: 31, name: '春日甜茶',   categoryId: 4, price: 479.00, image: '/images/春日甜茶.jpg', images: null, description: '粉嫩甜美系花篮，温柔可爱',              stock: 20, sales: 95,  isRecommend: 1, status: 1 },
  { id: 32, name: '春日童话',   categoryId: 4, price: 529.00, image: '/images/春日童话.jpg', images: null, description: '梦幻粉紫色花篮，童话般浪漫',            stock: 16, sales: 68,  isRecommend: 0, status: 1 },
  { id: 33, name: '繁花入梦',   categoryId: 4, price: 599.00, image: '/images/繁花入梦.jpg', images: null, description: '缤纷繁花，如梦似幻的精致花篮',           stock: 14, sales: 105, isRecommend: 1, status: 1 },
  { id: 34, name: '加州阳光',   categoryId: 4, price: 689.00, image: '/images/加州阳光.jpg', images: null, description: '明亮橙色系花篮，活力四射',                stock: 10, sales: 58,  isRecommend: 0, status: 1 },
  { id: 35, name: '蓝色蝴蝶',   categoryId: 4, price: 569.00, image: '/images/蓝色蝴蝶.jpg', images: null, description: '蓝紫色调花篮，蝴蝶点缀优雅动人',        stock: 13, sales: 80,  isRecommend: 1, status: 1 },
  { id: 36, name: '明媚清晨',   categoryId: 4, price: 519.00, image: '/images/明媚清晨.jpg', images: null, description: '清新黄白配色花篮，明媚温暖',            stock: 17, sales: 63,  isRecommend: 0, status: 1 },
  { id: 37, name: '奶油珊瑚',   categoryId: 4, price: 589.00, image: '/images/奶油珊瑚.jpg', images: null, description: '奶油色珊瑚粉花篮，温柔高级',            stock: 15, sales: 92,  isRecommend: 1, status: 1 },
  { id: 38, name: '平安喜乐',   categoryId: 4, price: 659.00, image: '/images/平安喜乐.jpg', images: null, description: '大气红色系花篮，祝愿平安喜乐',          stock: 11, sales: 118, isRecommend: 1, status: 1 },
  { id: 39, name: '乔迁之喜',   categoryId: 4, price: 629.00, image: '/images/乔迁之喜.jpg', images: null, description: '乔迁庆典花篮，红红火火',                  stock: 12, sales: 76,  isRecommend: 0, status: 1 },
  { id: 40, name: '秋日私语',   categoryId: 4, price: 549.00, image: '/images/秋日私语.jpg', images: null, description: '秋色系花篮，温暖内敛',                    stock: 14, sales: 55,  isRecommend: 0, status: 1 },
  { id: 41, name: '山有扶苏',   categoryId: 4, price: 579.00, image: '/images/山有扶苏.jpg', images: null, description: '清雅绿白色花篮，山有扶苏隰有荷华',      stock: 16, sales: 42,  isRecommend: 0, status: 1 },
  { id: 42, name: '生意兴隆',   categoryId: 4, price: 719.00, image: '/images/生意兴隆.jpg', images: null, description: '大型豪华花篮，祝愿生意兴隆',            stock: 8,  sales: 145, isRecommend: 1, status: 1 },
  { id: 43, name: '雅舍小品',   categoryId: 4, price: 469.00, image: '/images/雅舍小品.jpg', images: null, description: '雅致简约花篮，品味之选',                  stock: 18, sales: 38,  isRecommend: 0, status: 1 },
  { id: 44, name: '云间紫雾',   categoryId: 4, price: 639.00, image: '/images/云间紫雾.jpg', images: null, description: '紫色系梦幻花篮，如云端紫雾',            stock: 13, sales: 67,  isRecommend: 1, status: 1 },
  { id: 45, name: '紫气东来',   categoryId: 4, price: 759.00, image: '/images/紫气东来.jpg', images: null, description: '紫色高端花篮，紫气东来祥瑞之兆',        stock: 9,  sales: 155, isRecommend: 1, status: 1 },
  // ========== 鲜花花束 — 热门推荐（9个） ==========
  { id: 46, name: '告白情书',       categoryId: 1, price: 199.00, image: '/recommend/1.jpg', images: null, description: '粉色系花束，告白首选',                    stock: 30, sales: 280, isRecommend: 1, status: 1 },
  { id: 47, name: '活力多巴胺',     categoryId: 1, price: 168.00, image: '/recommend/2.jpg', images: null, description: '明亮色彩花束，满满活力',                  stock: 35, sales: 220, isRecommend: 1, status: 1 },
  { id: 48, name: '温柔心语',       categoryId: 1, price: 128.00, image: '/recommend/3.jpg', images: null, description: '温柔系花束，诉说心语',                    stock: 40, sales: 310, isRecommend: 1, status: 1 },
  { id: 49, name: '遇见美好',       categoryId: 1, price: 158.00, image: '/recommend/4.jpg', images: null, description: '清新花束，遇见生活美好',                  stock: 28, sales: 195, isRecommend: 1, status: 1 },
  { id: 50, name: '无暇紫玉',       categoryId: 1, price: 238.00, image: '/recommend/5.jpg', images: null, description: '紫色系花束，高贵无暇',                    stock: 22, sales: 170, isRecommend: 1, status: 1 },
  { id: 51, name: '贩卖温柔',       categoryId: 1, price: 148.00, image: '/recommend/6.jpg', images: null, description: '温柔治愈系花束，贩卖人间温柔',            stock: 32, sales: 255, isRecommend: 1, status: 1 },
  { id: 52, name: '落在生命里的光', categoryId: 1, price: 288.00, image: '/recommend/7.jpg', images: null, description: '阳光般温暖的花束，照亮每一天',            stock: 18, sales: 210, isRecommend: 1, status: 1 },
  { id: 53, name: '郁你在一起',     categoryId: 1, price: 358.00, image: '/recommend/8.jpg', images: null, description: '郁金香主题花束，与你相伴',                stock: 20, sales: 180, isRecommend: 1, status: 1 },
  { id: 54, name: '玫瑰之约',       categoryId: 1, price: 108.00, image: '/recommend/9.jpg', images: null, description: '经典红玫瑰花束，浪漫之约',                stock: 45, sales: 350, isRecommend: 1, status: 1 },
  // ========== 永生花（11个新增） ==========
  { id: 55, name: '冰淇淋花',     categoryId: 2, price: 329.00, image: '/images/冰淇淋花.jpg', images: null, description: '甜美冰淇淋造型永生花，可爱治愈',            stock: 20, sales: 145, isRecommend: 1, status: 1 },
  { id: 56, name: '春日来信',     categoryId: 2, price: 299.00, image: '/images/春日来信.jpg', images: null, description: '春日气息永生花，如信笺般温柔',              stock: 25, sales: 120, isRecommend: 0, status: 1 },
  { id: 57, name: '多巴胺陶瓷花', categoryId: 2, price: 349.00, image: '/images/多巴胺陶瓷花.jpg', images: null, description: '彩色陶瓷瓶永生花，释放快乐因子',        stock: 18, sales: 98,  isRecommend: 1, status: 1 },
  { id: 58, name: '拂尘',         categoryId: 2, price: 279.00, image: '/images/拂尘.jpg', images: null, description: '简约白绿色永生花，拂去尘埃',                  stock: 22, sales: 85,  isRecommend: 0, status: 1 },
  { id: 59, name: '海盐柠檬',     categoryId: 2, price: 319.00, image: '/images/海盐柠檬.jpg', images: null, description: '蓝黄色调永生花，海盐柠檬的清新',            stock: 20, sales: 110, isRecommend: 1, status: 1 },
  { id: 60, name: '绿色自由',     categoryId: 2, price: 289.00, image: '/images/绿色自由.jpg', images: null, description: '绿色系永生花，自由生长',                    stock: 24, sales: 72,  isRecommend: 0, status: 1 },
  { id: 61, name: '米娅的梦',     categoryId: 2, price: 379.00, image: '/images/米娅的梦.jpg', images: null, description: '梦幻粉紫色永生花，少女的梦境',              stock: 16, sales: 135, isRecommend: 1, status: 1 },
  { id: 62, name: '清新小树',     categoryId: 2, price: 259.00, image: '/images/清新小树.jpg', images: null, description: '小树造型永生花，清新自然',                  stock: 28, sales: 65,  isRecommend: 0, status: 1 },
  { id: 63, name: '夏日海风',     categoryId: 2, price: 339.00, image: '/images/夏日海风.jpg', images: null, description: '蓝白色调永生花，夏日海风吹拂',              stock: 19, sales: 102, isRecommend: 1, status: 1 },
  { id: 64, name: '星光洒池塘',   categoryId: 2, price: 369.00, image: '/images/星光洒池塘.jpg', images: null, description: '浪漫紫色永生花，星光洒落',                stock: 15, sales: 88,  isRecommend: 1, status: 1 },
  { id: 65, name: '绚丽烟花',     categoryId: 2, price: 399.00, image: '/images/绚丽烟花.jpg', images: null, description: '多彩永生花束，如烟花般绚烂',                stock: 12, sales: 150, isRecommend: 1, status: 1 }
]

// 专题活动
export const topics = [
  { id: 1, title: '520情人节专题', cover: '/recommend/1.jpg', intro: '用花语诉说爱意，520精选花束', status: 1 },
  { id: 2, title: '毕业季花束',   cover: '/images/3.jpg', intro: '献给即将毕业的你，前程似锦',   status: 1 },
  { id: 3, title: '开业大吉',     cover: '/images/开业大吉.jpg', intro: '开业庆典花篮专场，恭祝生意兴隆财源广进', status: 1 }
]

// 定制素材
export const materials = [
  // ===== 鲜花 =====
  // 玫瑰 (5)
  { id: 1,  name: '红玫瑰',     type: 'fresh_flower', subCategory: '玫瑰',   price: 5.00,  description: '经典红玫瑰，象征热烈的爱情',     image: '/materials/flowers/玫瑰/红玫瑰.jpg' },
  { id: 2,  name: '粉玫瑰',     type: 'fresh_flower', subCategory: '玫瑰',   price: 6.00,  description: '粉色玫瑰，温柔浪漫，适合表白',     image: '/materials/flowers/玫瑰/粉玫瑰.jpg' },
  { id: 3,  name: '白玫瑰',     type: 'fresh_flower', subCategory: '玫瑰',   price: 5.50,  description: '纯白玫瑰，圣洁高雅',               image: '/materials/flowers/玫瑰/白玫瑰.jpg' },
  { id: 4,  name: '黄玫瑰',     type: 'fresh_flower', subCategory: '玫瑰',   price: 6.50,  description: '黄色玫瑰，友谊与温暖',             image: '/materials/flowers/玫瑰/黄玫瑰.jpg' },
  { id: 5,  name: '紫玫瑰',     type: 'fresh_flower', subCategory: '玫瑰',   price: 7.00,  description: '紫色玫瑰，神秘高贵',               image: '/materials/flowers/玫瑰/紫玫瑰.jpg' },
  // 康乃馨 (3)
  { id: 6,  name: '橙色康乃馨', type: 'fresh_flower', subCategory: '康乃馨', price: 4.50,  description: '橙色康乃馨，活力温暖',             image: '/materials/flowers/康乃馨/橙色康乃馨.jpg' },
  { id: 7,  name: '绿色康乃馨', type: 'fresh_flower', subCategory: '康乃馨', price: 5.00,  description: '绿色康乃馨，清新自然',             image: '/materials/flowers/康乃馨/绿色康乃馨.jpg' },
  { id: 8,  name: '紫色康乃馨', type: 'fresh_flower', subCategory: '康乃馨', price: 5.50,  description: '紫色康乃馨，优雅浪漫',             image: '/materials/flowers/康乃馨/紫色康乃馨.jpg' },
  // 百合 (5)
  { id: 9,  name: '白色百合',   type: 'fresh_flower', subCategory: '百合',   price: 8.00,  description: '白色百合，纯洁高雅，香气怡人',     image: '/materials/flowers/百合/白色百合.jpg' },
  { id: 10, name: '橙色百合',   type: 'fresh_flower', subCategory: '百合',   price: 8.50,  description: '橙色百合，热情奔放',               image: '/materials/flowers/百合/橙色百合.jpg' },
  { id: 11, name: '粉色百合',   type: 'fresh_flower', subCategory: '百合',   price: 8.50,  description: '粉色百合，温柔芳香',               image: '/materials/flowers/百合/粉色百合.jpg' },
  { id: 12, name: '红色百合',   type: 'fresh_flower', subCategory: '百合',   price: 9.00,  description: '红色百合，热情浓郁',               image: '/materials/flowers/百合/红色百合.jpg' },
  { id: 13, name: '黄色百合',   type: 'fresh_flower', subCategory: '百合',   price: 8.00,  description: '黄色百合，阳光快乐',               image: '/materials/flowers/百合/黄色百合.jpg' },
  // 郁金香 (5)
  { id: 14, name: '橙色郁金香', type: 'fresh_flower', subCategory: '郁金香', price: 8.00,  description: '橙色郁金香，活力四射',             image: '/materials/flowers/郁金香/橙色郁金香.jpg' },
  { id: 15, name: '粉色郁金香', type: 'fresh_flower', subCategory: '郁金香', price: 8.00,  description: '粉色郁金香，永远的爱',             image: '/materials/flowers/郁金香/粉色郁金香.jpg' },
  { id: 16, name: '红色郁金香', type: 'fresh_flower', subCategory: '郁金香', price: 8.00,  description: '红色郁金香，爱的宣言',             image: '/materials/flowers/郁金香/红色郁金香.jpg' },
  { id: 17, name: '蓝色郁金香', type: 'fresh_flower', subCategory: '郁金香', price: 9.50,  description: '蓝色郁金香，独特稀有',             image: '/materials/flowers/郁金香/蓝色郁金香.jpg' },
  { id: 18, name: '紫色郁金香', type: 'fresh_flower', subCategory: '郁金香', price: 8.50,  description: '紫色郁金香，高贵神秘',             image: '/materials/flowers/郁金香/紫色郁金香.jpg' },
  // 向日葵 (4)
  { id: 19, name: '橙红向日葵',     type: 'fresh_flower', subCategory: '向日葵', price: 7.00,  description: '橙红向日葵，热情似火',         image: '/materials/flowers/向日葵/橙红向日葵.jpg' },
  { id: 20, name: '金黄向日葵',     type: 'fresh_flower', subCategory: '向日葵', price: 7.00,  description: '金黄向日葵，阳光与希望',       image: '/materials/flowers/向日葵/金黄向日葵.jpg' },
  { id: 21, name: '橘粉向日葵',     type: 'fresh_flower', subCategory: '向日葵', price: 7.50,  description: '橘粉向日葵，温柔浪漫',         image: '/materials/flowers/向日葵/橘粉向日葵.jpg' },
  { id: 22, name: '奶油白向日葵',   type: 'fresh_flower', subCategory: '向日葵', price: 8.00,  description: '奶油白向日葵，清新别致',       image: '/materials/flowers/向日葵/奶油白向日葵.jpg' },
  // 满天星 (5)
  { id: 23, name: '白色满天星', type: 'fresh_flower', subCategory: '满天星', price: 4.00,  description: '白色满天星，如繁星点点',           image: '/materials/flowers/满天星/白色满天星.jpg' },
  { id: 24, name: '粉色满天星', type: 'fresh_flower', subCategory: '满天星', price: 4.50,  description: '粉色满天星，梦幻浪漫',             image: '/materials/flowers/满天星/粉色满天星.jpg' },
  { id: 25, name: '黄色满天星', type: 'fresh_flower', subCategory: '满天星', price: 4.50,  description: '黄色满天星，明亮温馨',             image: '/materials/flowers/满天星/黄色满天星.jpg' },
  { id: 26, name: '蓝色满天星', type: 'fresh_flower', subCategory: '满天星', price: 5.00,  description: '蓝色满天星，深邃静谧',             image: '/materials/flowers/满天星/蓝色满天星.jpg' },
  { id: 27, name: '紫色满天星', type: 'fresh_flower', subCategory: '满天星', price: 5.00,  description: '紫色满天星，浪漫星空',             image: '/materials/flowers/满天星/紫色满天星.jpg' },
  // 洋桔梗 (5)
  { id: 28, name: '白色洋桔梗', type: 'fresh_flower', subCategory: '洋桔梗', price: 6.50,  description: '白色洋桔梗，清新别致',             image: '/materials/flowers/洋桔梗/白色洋桔梗.jpg' },
  { id: 29, name: '粉色洋桔梗', type: 'fresh_flower', subCategory: '洋桔梗', price: 7.00,  description: '粉色洋桔梗，温柔甜美',             image: '/materials/flowers/洋桔梗/粉色洋桔梗.jpg' },
  { id: 30, name: '蓝色洋桔梗', type: 'fresh_flower', subCategory: '洋桔梗', price: 7.50,  description: '蓝色洋桔梗，静谧优雅',             image: '/materials/flowers/洋桔梗/蓝色洋桔梗.jpg' },
  { id: 31, name: '绿色洋桔梗', type: 'fresh_flower', subCategory: '洋桔梗', price: 7.00,  description: '绿色洋桔梗，清新自然',             image: '/materials/flowers/洋桔梗/绿色洋桔梗.jpg' },
  { id: 32, name: '紫色洋桔梗', type: 'fresh_flower', subCategory: '洋桔梗', price: 7.00,  description: '紫色洋桔梗，优雅迷人',             image: '/materials/flowers/洋桔梗/紫色洋桔梗.jpg' },
  // 雏菊 (5)
  { id: 33, name: '白色雏菊',   type: 'fresh_flower', subCategory: '雏菊',   price: 3.50,  description: '白色小雏菊，天真烂漫',             image: '/materials/flowers/雏菊/白色雏菊.jpg' },
  { id: 34, name: '粉色雏菊',   type: 'fresh_flower', subCategory: '雏菊',   price: 3.50,  description: '粉色雏菊，可爱甜美',               image: '/materials/flowers/雏菊/粉色雏菊.jpg' },
  { id: 35, name: '红色雏菊',   type: 'fresh_flower', subCategory: '雏菊',   price: 4.00,  description: '红色雏菊，热情洋溢',               image: '/materials/flowers/雏菊/红色雏菊.jpg' },
  { id: 36, name: '黄色雏菊',   type: 'fresh_flower', subCategory: '雏菊',   price: 3.50,  description: '黄色小雏菊，明媚可爱',             image: '/materials/flowers/雏菊/黄色雏菊.jpg' },
  { id: 37, name: '紫色雏菊',   type: 'fresh_flower', subCategory: '雏菊',   price: 4.00,  description: '紫色雏菊，浪漫优雅',               image: '/materials/flowers/雏菊/紫色雏菊.jpg' },
  // 绣球 (5)
  { id: 38, name: '白色绣球',   type: 'fresh_flower', subCategory: '绣球',   price: 9.00,  description: '白色绣球花，清雅大气',             image: '/materials/flowers/绣球/白色绣球.jpg' },
  { id: 39, name: '粉色绣球',   type: 'fresh_flower', subCategory: '绣球',   price: 9.50,  description: '粉色绣球花，浪漫团簇',             image: '/materials/flowers/绣球/粉色绣球.jpg' },
  { id: 40, name: '蓝色绣球',   type: 'fresh_flower', subCategory: '绣球',   price: 9.00,  description: '蓝色绣球花，饱满丰盈',             image: '/materials/flowers/绣球/蓝色绣球.jpg' },
  { id: 41, name: '绿色绣球',   type: 'fresh_flower', subCategory: '绣球',   price: 9.50,  description: '绿色绣球花，清新脱俗',             image: '/materials/flowers/绣球/绿色绣球.jpg' },
  { id: 42, name: '紫色绣球',   type: 'fresh_flower', subCategory: '绣球',   price: 10.00, description: '紫色绣球花，高贵典雅',             image: '/materials/flowers/绣球/紫色绣球.jpg' },
  // 勿忘我 (4)
  { id: 43, name: '白色勿忘我', type: 'fresh_flower', subCategory: '勿忘我', price: 5.00,  description: '白色勿忘我，纯洁记忆',             image: '/materials/flowers/勿忘我/白色勿忘我.jpg' },
  { id: 44, name: '粉色勿忘我', type: 'fresh_flower', subCategory: '勿忘我', price: 5.50,  description: '粉色勿忘我，温柔思念',             image: '/materials/flowers/勿忘我/粉色勿忘我.jpg' },
  { id: 45, name: '绿色勿忘我', type: 'fresh_flower', subCategory: '勿忘我', price: 5.50,  description: '绿色勿忘我，希望永存',             image: '/materials/flowers/勿忘我/绿色勿忘我.jpg' },
  { id: 46, name: '紫色勿忘我', type: 'fresh_flower', subCategory: '勿忘我', price: 6.00,  description: '紫色勿忘我，永恒的爱',             image: '/materials/flowers/勿忘我/紫色勿忘我.jpg' },
  // ===== 配叶 =====
  { id: 101, name: '白掌',       type: 'foliage',  price: 6.00,  description: '白掌配叶，清新雅致',               image: '/images/白掌.jpg' },
  { id: 102, name: '贝壳草',     type: 'foliage',  price: 5.50,  description: '贝壳草配叶，独特造型',             image: '/images/贝壳草.jpg' },
  { id: 103, name: '钢草',       type: 'foliage',  price: 7.00,  description: '钢草配叶，硬朗线条',               image: '/images/钢草.jpg' },
  { id: 104, name: '九星叶',     type: 'foliage',  price: 5.00,  description: '九星叶配叶，星形叶片',             image: '/images/九星叶.jpg' },
  { id: 105, name: '蓝星蕨',     type: 'foliage',  price: 6.50,  description: '蓝星蕨配叶，蓝绿色调',             image: '/images/蓝星蕨.jpg' },
  { id: 106, name: '绿铃草',     type: 'foliage',  price: 4.50,  description: '绿铃草配叶，铃铛般可爱',           image: '/images/绿铃草.jpg' },
  { id: 107, name: '喷泉草',     type: 'foliage',  price: 5.50,  description: '喷泉草配叶，如水花四溅',           image: '/images/喷泉草.jpg' },
  { id: 108, name: '蓬莱松',     type: 'foliage',  price: 8.00,  description: '蓬莱松配叶，苍劲有力',             image: '/images/蓬莱松.jpg' },
  { id: 109, name: '兔尾草',     type: 'foliage',  price: 4.00,  description: '兔尾草配叶，柔软可爱',             image: '/images/兔尾草.jpg' },
  { id: 110, name: '小盼草',     type: 'foliage',  price: 5.00,  description: '小盼草配叶，细长优雅',             image: '/images/小盼草.jpg' },
  { id: 111, name: '雪柳叶',     type: 'foliage',  price: 5.50,  description: '雪柳叶配叶，洁白如雪',             image: '/images/雪柳叶.jpg' },
  { id: 112, name: '尤加利叶',   type: 'foliage',  price: 6.00,  description: '尤加利叶配叶，经典百搭',           image: '/images/尤加利叶.jpg' },
  { id: 113, name: '鸢尾叶',     type: 'foliage',  price: 5.00,  description: '鸢尾叶配叶，优雅修长',             image: '/images/鸢尾叶.jpg' },
  // ===== 丝带 =====
  // 丝绸丝带 (13)
  { id: 201, name: '北欧黄丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '北欧黄丝绸丝带，明亮温暖',     image: '/materials/ribbons/丝绸丝带/北欧黄.jpg' },
  { id: 202, name: '本白丝绸丝带',     type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '本白丝绸丝带，纯净素雅',       image: '/materials/ribbons/丝绸丝带/本白.jpg' },
  { id: 203, name: '春苔绿丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '春苔绿丝绸丝带，春日气息',     image: '/materials/ribbons/丝绸丝带/春苔绿.jpg' },
  { id: 204, name: '蒂芙兰丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '蒂芙兰丝绸丝带，高级优雅',     image: '/materials/ribbons/丝绸丝带/蒂芙兰.jpg' },
  { id: 205, name: '粉红丝绸丝带',     type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '粉红丝绸丝带，甜美可爱',       image: '/materials/ribbons/丝绸丝带/粉红.jpg' },
  { id: 206, name: '灰粉丝绸丝带',     type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '灰粉丝绸丝带，高级莫兰迪色',   image: '/materials/ribbons/丝绸丝带/灰粉.jpg' },
  { id: 207, name: '酒红丝绸丝带',     type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '酒红丝绸丝带，复古浓郁',       image: '/materials/ribbons/丝绸丝带/酒红.jpg' },
  { id: 208, name: '柠檬黄丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '柠檬黄丝绸丝带，活力满满',     image: '/materials/ribbons/丝绸丝带/柠檬黄.jpg' },
  { id: 209, name: '苔藓绿丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '苔藓绿丝绸丝带，自然清新',     image: '/materials/ribbons/丝绸丝带/苔藓绿.jpg' },
  { id: 210, name: '雾霾蓝丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '雾霾蓝丝绸丝带，低调优雅',     image: '/materials/ribbons/丝绸丝带/雾霾蓝.jpg' },
  { id: 211, name: '雾霾紫丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '雾霾紫丝绸丝带，神秘浪漫',     image: '/materials/ribbons/丝绸丝带/雾霾紫.jpg' },
  { id: 212, name: '香槟金丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '香槟金丝绸丝带，闪耀奢华',     image: '/materials/ribbons/丝绸丝带/香槟金.jpg' },
  { id: 213, name: '烟粉灰丝绸丝带',   type: 'ribbon', subCategory: '丝绸丝带', price: 3.00,  description: '烟粉灰丝绸丝带，温柔高级',     image: '/materials/ribbons/丝绸丝带/烟粉灰.jpg' },
  // 透明丝带 (7)
  { id: 214, name: '帝王金透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '帝王金透明丝带，闪耀奢华',     image: '/materials/ribbons/透明丝带/帝王金.jpg' },
  { id: 215, name: '丁香紫透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '丁香紫透明丝带，温柔梦幻',     image: '/materials/ribbons/透明丝带/丁香紫.jpg' },
  { id: 216, name: '海葵粉透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '海葵粉透明丝带，甜美元气',     image: '/materials/ribbons/透明丝带/海葵粉.jpg' },
  { id: 217, name: '海星红透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '海星红透明丝带，热情明亮',     image: '/materials/ribbons/透明丝带/海星红.jpg' },
  { id: 218, name: '美人粉透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '美人粉透明丝带，柔和优雅',     image: '/materials/ribbons/透明丝带/美人粉.jpg' },
  { id: 219, name: '墨鱼黑透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '墨鱼黑透明丝带，高级暗黑风',   image: '/materials/ribbons/透明丝带/墨鱼黑.jpg' },
  { id: 220, name: '天空蓝透明丝带',   type: 'ribbon', subCategory: '透明丝带', price: 2.50,  description: '天空蓝透明丝带，清爽通透',     image: '/materials/ribbons/透明丝带/天空蓝.jpg' },
  // ===== 包装 =====
  // 雪梨纸 (9)
  { id: 301, name: '复古红雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '复古红雪梨纸，经典优雅',       image: '/materials/wrappers/雪梨纸/复古红.jpg' },
  { id: 302, name: '海松绿雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '海松绿雪梨纸，静谧自然',       image: '/materials/wrappers/雪梨纸/海松绿.jpg' },
  { id: 303, name: '爵士蓝雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '爵士蓝雪梨纸，深邃雅致',       image: '/materials/wrappers/雪梨纸/爵士蓝.jpg' },
  { id: 304, name: '奶黄雪梨纸',     type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '奶黄雪梨纸，温暖柔和',         image: '/materials/wrappers/雪梨纸/奶黄.jpg' },
  { id: 305, name: '奶油白雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '奶油白雪梨纸，纯净百搭',       image: '/materials/wrappers/雪梨纸/奶油白.jpg' },
  { id: 306, name: '奶油紫雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '奶油紫雪梨纸，甜美浪漫',       image: '/materials/wrappers/雪梨纸/奶油紫.jpg' },
  { id: 307, name: '藕灰雪梨纸',     type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '藕灰雪梨纸，高级莫兰迪色',     image: '/materials/wrappers/雪梨纸/藕灰.jpg' },
  { id: 308, name: '樱花粉雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '樱花粉雪梨纸，少女心爆棚',     image: '/materials/wrappers/雪梨纸/樱花粉.jpg' },
  { id: 309, name: '钻石黑雪梨纸',   type: 'wrapper', subCategory: '雪梨纸', price: 8.00,  description: '钻石黑雪梨纸，酷炫奢华',       image: '/materials/wrappers/雪梨纸/钻石黑.jpg' },
  // 花瓣纸 (8)
  { id: 310, name: '白色花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '白色花瓣纸，纯净典雅',         image: '/materials/wrappers/花瓣纸/白色.jpg' },
  { id: 311, name: '黑色花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '黑色花瓣纸，个性酷感',         image: '/materials/wrappers/花瓣纸/黑色.jpg' },
  { id: 312, name: '酒红花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '酒红花瓣纸，复古浓郁',         image: '/materials/wrappers/花瓣纸/酒红.jpg' },
  { id: 313, name: '米黄花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '米黄花瓣纸，温暖柔和',         image: '/materials/wrappers/花瓣纸/米黄.jpg' },
  { id: 314, name: '奶绿花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '奶绿花瓣纸，清新自然',         image: '/materials/wrappers/花瓣纸/奶绿.jpg' },
  { id: 315, name: '浅粉花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '浅粉花瓣纸，温柔甜美',         image: '/materials/wrappers/花瓣纸/浅粉.jpg' },
  { id: 316, name: '浅紫花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '浅紫花瓣纸，梦幻浪漫',         image: '/materials/wrappers/花瓣纸/浅紫.jpg' },
  { id: 317, name: '水蓝花瓣纸',     type: 'wrapper', subCategory: '花瓣纸', price: 10.00, description: '水蓝花瓣纸，清澈通透',         image: '/materials/wrappers/花瓣纸/水蓝.jpg' },
  // 报纸 (1)
  { id: 318, name: '英文报纸',       type: 'wrapper', subCategory: '报纸',   price: 7.00,  description: '复古英文报纸风格，文艺范',     image: '/materials/wrappers/报纸/报纸.jpg' },
  // ===== 配件 =====
  { id: 401, name: '金属蝴蝶',       type: 'accessory', price: 10.00, description: '精致金属蝴蝶装饰，增添灵动感',       image: '/materials/accessories/金属蝴蝶.jpg' },
  { id: 402, name: '金属夹贺卡',     type: 'accessory', price: 8.00,  description: '金属夹+贺卡套装，写下真挚祝福',       image: '/materials/accessories/金属夹贺卡.jpg' },
  { id: 403, name: '烫金花束留言卡', type: 'accessory', price: 6.00,  description: '烫金工艺留言卡，高端精致',             image: '/materials/accessories/烫金花束留言卡.jpg' },
  { id: 404, name: '小熊抱抱桶',     type: 'accessory', price: 20.00, description: '可爱小熊抱抱桶，温暖治愈',             image: '/materials/accessories/小熊抱抱桶.jpg' },
  { id: 405, name: '星星灯',         type: 'accessory', price: 12.00, description: 'LED星星灯串，点亮浪漫氛围',             image: '/materials/accessories/星星灯.jpg' },
  { id: 406, name: 'LED字母灯',      type: 'accessory', price: 15.00, description: 'LED字母灯牌，定制专属字母',             image: '/materials/accessories/LED字母灯.jpg' }
]

// 预设测试账号
const defaultUser = {
  id: 1,
  username: 'admin',
  nickname: '花花用户',
  phone: '13800138000',
  avatar: '',
  level: 1,
  points: 500
}

// ==================== localStorage 工具函数 ====================
export function lsGet(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch { return fallback }
}

export function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// 初始化默认测试账号
if (!lsGet('mock_users')) {
  lsSet('mock_users', [defaultUser])
  lsSet('mock_carts', [])
  lsSet('mock_orders', [])
  lsSet('mock_addresses', [])
  lsSet('mock_reviews', [])
  lsSet('mock_messages', [])
  lsSet('mock_custom_schemes', [])
}

// 生成唯一 ID
let _idCounter = Date.now()
export function nextId() { return ++_idCounter }

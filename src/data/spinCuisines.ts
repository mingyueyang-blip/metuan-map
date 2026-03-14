import type { TasteCategory } from './tasteMap';

export interface SpinCuisine {
  subcategory: string;
  taste: TasteCategory;
  reasons: string[];
}

export const spinCuisines: SpinCuisine[] = [
  // heavy
  { subcategory: '麻辣烫', taste: 'heavy', reasons: ['自选配菜过瘾', '重口味解馋'] },
  { subcategory: '麻辣香锅', taste: 'heavy', reasons: ['一锅炒爽', '解馋利器'] },
  { subcategory: '冒菜', taste: 'heavy', reasons: ['配料多多', '重口味一人食'] },
  { subcategory: '火锅', taste: 'heavy', reasons: ['多人聚餐首选', '氛围感拉满'] },
  { subcategory: '小火锅', taste: 'heavy', reasons: ['一人食友好', '冬天续命'] },
  { subcategory: '炭火烤肉', taste: 'heavy', reasons: ['肉食主义', '聚餐氛围强'] },
  { subcategory: '烧烤', taste: 'heavy', reasons: ['夜宵经典', '边吃边聊'] },
  { subcategory: '炸串', taste: 'heavy', reasons: ['边走边吃', '快速满足'] },
  { subcategory: '重庆小面', taste: 'heavy', reasons: ['上菜极快', '一碗辣到爽'] },
  { subcategory: '黄焖鸡米饭', taste: 'heavy', reasons: ['下饭稳妥', '性价比之选'] },
  // light
  { subcategory: '咖啡', taste: 'light', reasons: ['安静有氛围', '续命必备'] },
  { subcategory: '西餐简餐', taste: 'light', reasons: ['环境好拍照', '约会推荐'] },
  { subcategory: '焗饭简餐', taste: 'light', reasons: ['轻松不吵', '一人也不尴尬'] },
  // neutral
  { subcategory: '盖饭', taste: 'neutral', reasons: ['出餐快', '十几块吃饱'] },
  { subcategory: '盖码饭', taste: 'neutral', reasons: ['份量大', '性价比之王'] },
  { subcategory: '石锅拌饭', taste: 'neutral', reasons: ['热乎精致', '有仪式感'] },
  { subcategory: '牛肉面', taste: 'neutral', reasons: ['份量足', '冬天首选'] },
  { subcategory: '汉堡', taste: 'neutral', reasons: ['出餐快方便', '口味重满足'] },
  { subcategory: '披萨', taste: 'neutral', reasons: ['适合分享', '氛围轻松'] },
  { subcategory: '奶茶', taste: 'neutral', reasons: ['排队短外带快', '续命快乐水'] },
  { subcategory: '果茶', taste: 'neutral', reasons: ['清爽解腻', '下午茶好选'] },
  { subcategory: '柠檬茶', taste: 'neutral', reasons: ['清爽解腻', '外带方便'] },
  { subcategory: '蛋糕甜品', taste: 'neutral', reasons: ['出片好看', '约会首选'] },
  { subcategory: '冰品/糖水', taste: 'neutral', reasons: ['解辣清爽', '夏天续命'] },
  { subcategory: '港式糖水', taste: 'neutral', reasons: ['解腻好去处', '吃完火锅来一碗'] },
];

import type { Deal } from '../types';

export const deals: Deal[] = [
  // 美团 (5)
  {
    id: 'D01', platform: '美团', title: '美团外卖新客红包', discount: '满20减8',
    scope: '大学城周边外卖', tags: ['新客专享', '外卖'],
    ctaText: '领券', imageColor: '#FFF3E0', description: '新用户首单立减，大学城商圈通用',
  },
  {
    id: 'D02', platform: '美团', title: '美团到店5折券', discount: '到店消费5折',
    scope: '指定合作餐厅', tags: ['到店', '限量'],
    ctaText: '抢券', imageColor: '#FFF3E0', description: '每日限量50张，先到先得',
    restaurantId: 'A05',
  },
  {
    id: 'D03', platform: '美团', title: '美团饮品满减', discount: '满15减5',
    scope: '奶茶/咖啡品类', tags: ['饮品', '外卖'],
    ctaText: '领券', imageColor: '#FFF3E0', description: '下午茶时段专用，14:00-17:00',
  },
  {
    id: 'D04', platform: '美团', title: '美团夜宵红包', discount: '满30减10',
    scope: '22:00后可用', tags: ['夜宵', '外卖'],
    ctaText: '领券', imageColor: '#FFF3E0', description: '夜宵专属优惠，夜猫子福利',
  },
  {
    id: 'D05', platform: '美团', title: '美团火锅节', discount: '火锅类满100减25',
    scope: '火锅/烤肉类商家', tags: ['火锅', '到店'],
    ctaText: '查看', imageColor: '#FFF3E0', description: '火锅季活动，多人更划算',
    restaurantId: 'C04',
  },
  // 滴滴出行 (4)
  {
    id: 'D06', platform: '滴滴', title: '到店打车券', discount: '快车立减5元',
    scope: '大学城→周边餐厅', tags: ['去吃前'],
    ctaText: '领券', imageColor: '#E8F5E9', description: '去吃饭的路上用，大学城范围内通用',
  },
  {
    id: 'D07', platform: '滴滴', title: '聚餐返程券', discount: '返程8折券',
    scope: '22:00前可用', tags: ['吃完回校'],
    ctaText: '领券', imageColor: '#E8F5E9', description: '吃完饭打车回学校更划算',
  },
  {
    id: 'D08', platform: '滴滴', title: '夜宵回校券', discount: '夜间立减6元',
    scope: '22:00-04:00可用', tags: ['夜宵返程'],
    ctaText: '领券', imageColor: '#E8F5E9', description: '夜宵结束安全回校，夜间专享',
    groupCompatible: true,
  },
  {
    id: 'D16', platform: '滴滴', title: '多人同行拼车券', discount: '拼车每人减3元',
    scope: '2人以上同行', tags: ['多人同行', '新客'],
    ctaText: '领券', imageColor: '#E8F5E9', description: '聚餐同行拼车更省，人越多越划算',
    groupCompatible: true,
  },
  // 校园福利 (4)
  {
    id: 'D09', platform: '校园福利', title: '学生证专属优惠', discount: '凭学生证减2-5元',
    scope: '合作商家到店出示', tags: ['学生专享', '到店'],
    ctaText: '查看商家', imageColor: '#E3F2FD', description: '出示学生证即可享受优惠',
  },
  {
    id: 'D10', platform: '校园福利', title: '校园卡充值返现', discount: '充100返10',
    scope: '校内食堂及合作商户', tags: ['充值', '学生专享'],
    ctaText: '去充值', imageColor: '#E3F2FD', description: '校园一卡通充值活动',
  },
  {
    id: 'D11', platform: '校园福利', title: '社团聚餐补贴', discount: '6人以上减30',
    scope: '合作火锅/烤肉店', tags: ['聚餐', '学生专享'],
    ctaText: '申请', imageColor: '#E3F2FD', description: '学生社团聚餐专属福利',
    restaurantId: 'C04',
  },
  {
    id: 'D12', platform: '校园福利', title: '新生季欢迎券', discount: '首次消费8折',
    scope: '大学城全品类', tags: ['新客专享', '全品类'],
    ctaText: '领取', imageColor: '#E3F2FD', description: '新生报到季限时活动',
  },
  // 推荐 (3)
  {
    id: 'D13', platform: '推荐', title: '今日新客券包', discount: '3张优惠券',
    scope: '大学城精选商家', tags: ['推荐', '新客专享'],
    ctaText: '一键领取', imageColor: '#FFF8E1', description: '编辑精选，新用户专属福利包',
  },
  {
    id: 'D14', platform: '推荐', title: '约会套餐优惠', discount: '双人套餐9折',
    scope: 'B大学周边西餐/甜品', tags: ['约会', '套餐'],
    ctaText: '查看', imageColor: '#FFF8E1', description: '约会场景精选，环境优先',
    restaurantId: 'B09',
  },
  {
    id: 'D15', platform: '推荐', title: '夜宵省钱攻略', discount: '多张夜宵券',
    scope: '22:00后营业商家', tags: ['夜宵', '省钱'],
    ctaText: '查看攻略', imageColor: '#FFF8E1', description: '夜猫子专属省钱指南',
  },
];

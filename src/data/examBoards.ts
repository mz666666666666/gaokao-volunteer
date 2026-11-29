export type ExamBoardLink = {
  province: string;
  name: string;
  url: string;
};

export type ExamBoardRegion = {
  region: string;
  items: ExamBoardLink[];
};

/** 各省教育考试院 / 招生考试院官网（官方入口） */
export const examBoardRegions: ExamBoardRegion[] = [
  {
    region: "华北",
    items: [
      { province: "北京", name: "北京教育考试院", url: "https://www.bjeea.cn/" },
      { province: "天津", name: "天津市教育招生考试院", url: "https://www.zhaokao.net/" },
      { province: "河北", name: "河北省教育考试院", url: "http://www.hebeea.edu.cn/" },
      { province: "山西", name: "山西省招生考试管理中心", url: "http://www.sxkszx.cn/" },
      { province: "内蒙古", name: "内蒙古招生考试信息网", url: "https://www.nm.zsks.cn/" },
    ],
  },
  {
    region: "东北",
    items: [
      { province: "辽宁", name: "辽宁招生考试之窗", url: "https://www.lnzsks.com/" },
      { province: "吉林", name: "吉林省教育考试院", url: "http://www.jleea.com.cn/" },
      { province: "黑龙江", name: "黑龙江省招生考试院", url: "https://www.lzk.hl.cn/" },
    ],
  },
  {
    region: "华东",
    items: [
      { province: "上海", name: "上海市教育考试院", url: "https://www.shmeea.edu.cn/" },
      { province: "江苏", name: "江苏省教育考试院", url: "https://www.jseea.cn/" },
      { province: "浙江", name: "浙江省教育考试院", url: "https://www.zjzs.net/" },
      { province: "安徽", name: "安徽省教育招生考试院", url: "https://www.ahzsks.cn/" },
      { province: "福建", name: "福建省教育考试院", url: "https://www.eeafj.cn/" },
      { province: "江西", name: "江西省教育考试院", url: "http://www.jxeea.cn/" },
      { province: "山东", name: "山东省教育招生考试院", url: "https://www.sdzk.cn/" },
    ],
  },
  {
    region: "中南",
    items: [
      { province: "河南", name: "河南省教育考试院", url: "http://www.haeea.cn/" },
      { province: "湖北", name: "湖北省教育考试院", url: "http://www.hbea.edu.cn/" },
      { province: "湖南", name: "湖南省教育考试院", url: "http://www.hneeb.cn/" },
      { province: "广东", name: "广东省教育考试院", url: "https://eea.gd.gov.cn/" },
      { province: "广西", name: "广西招生考试院", url: "https://www.gxeea.cn/" },
      { province: "海南", name: "海南省考试局", url: "http://ea.hainan.gov.cn/" },
    ],
  },
  {
    region: "西南",
    items: [
      { province: "重庆", name: "重庆招生考试信息网", url: "https://www.cqksy.cn/" },
      { province: "四川", name: "四川省教育考试院", url: "https://www.sceea.cn/" },
      { province: "贵州", name: "贵州省招生考试院", url: "https://zhaosheng.ea.gz.cn/" },
      { province: "云南", name: "云南省招生考试院", url: "https://www.ynzs.cn/" },
      { province: "西藏", name: "西藏自治区教育考试院", url: "https://zsks.edu.xizang.gov.cn/" },
    ],
  },
  {
    region: "西北",
    items: [
      { province: "陕西", name: "陕西省教育考试院", url: "https://www.sneea.cn/" },
      { province: "甘肃", name: "甘肃省教育考试院", url: "https://www.ganseea.cn/" },
      { province: "青海", name: "青海省教育招生考试院", url: "http://www.qhjyks.com/" },
      { province: "宁夏", name: "宁夏教育考试院", url: "https://www.nxjyks.cn/" },
      { province: "新疆", name: "新疆招生网", url: "http://www.xjzk.gov.cn/" },
    ],
  },
];

export const allExamBoards = examBoardRegions.flatMap((region) => region.items);

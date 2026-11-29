/** 各省考试院 / 教育招生考试院官网（官方入口，便于考生查政策） */
export type ExamAuthorityLink = {
  province: string;
  url: string;
};

export type ExamAuthorityRegion = {
  region: string;
  items: ExamAuthorityLink[];
};

export const examAuthorityRegions: ExamAuthorityRegion[] = [
  {
    region: "华北",
    items: [
      { province: "北京", url: "https://www.bjeea.cn/" },
      { province: "天津", url: "https://www.zhaokao.net/" },
      { province: "河北", url: "http://www.hebeea.edu.cn/" },
      { province: "山西", url: "http://www.sxkszx.cn/" },
      { province: "内蒙古", url: "https://www.nm.zsks.cn/" },
    ],
  },
  {
    region: "东北",
    items: [
      { province: "辽宁", url: "https://www.lnzsks.com/" },
      { province: "吉林", url: "http://www.jleea.com.cn/" },
      { province: "黑龙江", url: "https://www.lzk.hl.cn/" },
    ],
  },
  {
    region: "华东",
    items: [
      { province: "上海", url: "https://www.shmeea.edu.cn/" },
      { province: "江苏", url: "https://www.jseea.cn/" },
      { province: "浙江", url: "https://www.zjzs.net/" },
      { province: "安徽", url: "https://www.ahzsks.cn/" },
      { province: "福建", url: "https://www.eeafj.cn/" },
      { province: "江西", url: "http://www.jxeea.cn/" },
      { province: "山东", url: "https://www.sdzk.cn/" },
    ],
  },
  {
    region: "中南",
    items: [
      { province: "河南", url: "http://www.haeea.cn/" },
      { province: "湖北", url: "http://www.hbea.edu.cn/" },
      { province: "湖南", url: "http://www.hneeb.cn/" },
      { province: "广东", url: "https://eea.gd.gov.cn/" },
      { province: "广西", url: "https://www.gxeea.cn/" },
      { province: "海南", url: "http://ea.hainan.gov.cn/" },
    ],
  },
  {
    region: "西南",
    items: [
      { province: "重庆", url: "https://www.cqksy.cn/" },
      { province: "四川", url: "https://www.sceea.cn/" },
      { province: "贵州", url: "https://zsksy.guizhou.gov.cn/" },
      { province: "云南", url: "https://www.ynzs.cn/" },
      { province: "西藏", url: "http://zsks.edu.xizang.gov.cn/" },
    ],
  },
  {
    region: "西北",
    items: [
      { province: "陕西", url: "http://www.sneea.cn/" },
      { province: "甘肃", url: "https://www.ganseea.cn/" },
      { province: "青海", url: "http://www.qhjyks.com/" },
      { province: "宁夏", url: "https://www.nxjyks.cn/" },
      { province: "新疆", url: "http://www.xjzk.gov.cn/" },
    ],
  },
];

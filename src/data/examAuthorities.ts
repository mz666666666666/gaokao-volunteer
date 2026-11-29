export type ExamAuthority = {
  name: string;
  url: string;
};

export type ExamRegion = {
  region: string;
  provinces: ExamAuthority[];
};

/** 全国各省考试院官网（官方入口，偶有改版请以实际页面为准） */
export const examAuthorityRegions: ExamRegion[] = [
  {
    region: "华北",
    provinces: [
      { name: "北京", url: "https://www.bjeea.cn/" },
      { name: "天津", url: "http://www.zhaokao.net/" },
      { name: "河北", url: "http://www.hebeea.edu.cn/" },
      { name: "山西", url: "http://www.sxkszx.cn/" },
      { name: "内蒙古", url: "https://www.nm.zsks.cn/" },
    ],
  },
  {
    region: "东北",
    provinces: [
      { name: "辽宁", url: "https://www.lnzsks.com/" },
      { name: "吉林", url: "http://www.jleea.com.cn/" },
      { name: "黑龙江", url: "https://www.lzk.hl.cn/" },
    ],
  },
  {
    region: "华东",
    provinces: [
      { name: "上海", url: "https://www.shmeea.edu.cn/" },
      { name: "江苏", url: "https://www.jseea.cn/" },
      { name: "浙江", url: "https://www.zjzs.net/" },
      { name: "安徽", url: "https://www.ahzsks.cn/" },
      { name: "福建", url: "https://www.eeafj.cn/" },
      { name: "江西", url: "http://www.jxeea.cn/" },
      { name: "山东", url: "https://www.sdzk.cn/" },
    ],
  },
  {
    region: "中南",
    provinces: [
      { name: "河南", url: "http://www.haeea.cn/" },
      { name: "湖北", url: "http://www.hbea.edu.cn/" },
      { name: "湖南", url: "http://www.hneeb.cn/" },
      { name: "广东", url: "https://eea.gd.gov.cn/" },
      { name: "广西", url: "https://www.gxeea.cn/" },
      { name: "海南", url: "http://ea.hainan.gov.cn/" },
    ],
  },
  {
    region: "西南",
    provinces: [
      { name: "重庆", url: "https://www.cqksy.cn/" },
      { name: "四川", url: "https://www.sceea.cn/" },
      { name: "贵州", url: "https://zhaosheng.eeagz.cn/" },
      { name: "云南", url: "https://www.ynzs.cn/" },
      { name: "西藏", url: "http://zsks.edu.xizang.gov.cn/" },
    ],
  },
  {
    region: "西北",
    provinces: [
      { name: "陕西", url: "https://www.sneea.cn/" },
      { name: "甘肃", url: "https://www.ganseea.cn/" },
      { name: "青海", url: "http://www.qhjyks.com/" },
      { name: "宁夏", url: "https://www.nxjyks.cn/" },
      { name: "新疆", url: "https://www.xjzk.gov.cn/" },
    ],
  },
];

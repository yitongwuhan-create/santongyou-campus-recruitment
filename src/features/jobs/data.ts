export type Company = "中国石油" | "中国石化" | "中国海油";
export type Stage = "关注" | "已投递" | "笔试" | "面试" | "Offer";
export type Job = { id:string; title:string; company:Company; unit:string; location:string; education:string; major:string; deadline:string; tags:string[]; description:string };

export const jobs: Job[] = [
  {id:"petro-geo",title:"地质勘探工程师",company:"中国石油",unit:"新疆油田分公司",location:"新疆·克拉玛依",education:"硕士及以上",major:"地质资源",deadline:"2026-08-18",tags:["能源一线","应届生"],description:"参与油气藏评价、地质建模与勘探方案研究。"},
  {id:"sino-chem",title:"化工工艺技术岗",company:"中国石化",unit:"镇海炼化",location:"浙江·宁波",education:"本科及以上",major:"化工材料",deadline:"2026-08-22",tags:["炼化基地","技术序列"],description:"负责生产装置工艺优化、运行分析及技术改造。"},
  {id:"cnooc-offshore",title:"海洋工程项目岗",company:"中国海油",unit:"有限湛江分公司",location:"广东·湛江",education:"硕士及以上",major:"海洋工程",deadline:"2026-08-26",tags:["海上平台","项目制"],description:"参与海上油气工程项目计划、协调与技术管理。"},
  {id:"petro-digital",title:"数字化开发工程师",company:"中国石油",unit:"昆仑数智",location:"北京",education:"本科及以上",major:"计算机",deadline:"2026-09-02",tags:["数字能源","研发"],description:"建设能源行业数据应用与生产经营数字化系统。"},
  {id:"sino-finance",title:"财务管理岗",company:"中国石化",unit:"销售华东分公司",location:"上海",education:"本科及以上",major:"财会经管",deadline:"2026-09-08",tags:["职能管理","轮岗"],description:"参与预算、成本、经营分析与财务管理工作。"},
  {id:"cnooc-newenergy",title:"新能源研究岗",company:"中国海油",unit:"新能源分公司",location:"天津",education:"硕士及以上",major:"新能源",deadline:"2026-09-12",tags:["绿色能源","科研"],description:"开展海上风电、碳管理与综合能源技术研究。"},
  {id:"petro-mech",title:"设备管理工程师",company:"中国石油",unit:"大庆石化",location:"黑龙江·大庆",education:"本科及以上",major:"机械自动化",deadline:"2026-09-15",tags:["生产技术","设备"],description:"负责炼化设备运行管理、检修计划与可靠性分析。"},
  {id:"sino-marketing",title:"市场营销岗",company:"中国石化",unit:"易捷销售有限公司",location:"湖北·武汉",education:"本科及以上",major:"财会经管",deadline:"2026-09-20",tags:["市场运营","成长快"],description:"参与零售业务策划、渠道运营与数据分析。"},
];

export function filterJobs(list:Job[], q:string, company:string, location:string, major:string){
  const key=q.trim().toLowerCase();
  return list.filter(j=>(!key||`${j.title}${j.unit}${j.tags.join("")}`.toLowerCase().includes(key))&&(!company||j.company===company)&&(!location||j.location.includes(location))&&(!major||j.major===major));
}

export type Question={id:string;category:string;text:string;options:string[];answer:number;explanation:string};
export const questions:Question[]=[
 {id:"q1",category:"行测",text:"某项目计划 12 天完成，前 4 天完成了总量的 1/3。按当前效率，剩余工作还需几天？",options:["6 天","8 天","10 天","12 天"],answer:1,explanation:"4 天完成 1/3，完成全部需 12 天，剩余需要 8 天。"},
 {id:"q2",category:"企业文化",text:"我国能源企业推进绿色低碳转型，最直接对应的是哪项行动？",options:["扩大单一能源依赖","发展风光等新能源业务","减少技术研发投入","停止数字化建设"],answer:1,explanation:"发展新能源与综合能源业务是绿色低碳转型的重要路径。"},
 {id:"q3",category:"专业知识",text:"油气勘探中，用于了解地下岩层结构的重要技术是？",options:["地震勘探","表面喷涂","物流分拣","市场抽样"],answer:0,explanation:"地震勘探通过分析人工地震波传播特征推断地下构造。"},
];

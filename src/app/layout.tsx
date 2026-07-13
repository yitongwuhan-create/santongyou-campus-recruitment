import type {Metadata} from "next";import "./globals.css";import {AppProvider} from "../features/state/app-state";import {SiteShell} from "../components/site-shell";
export const metadata:Metadata={title:"油途校招｜三桶油校园招聘服务",description:"面向大学生的三桶油岗位、投递与备考服务"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body><AppProvider><SiteShell>{children}</SiteShell></AppProvider></body></html>}

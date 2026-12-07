/** 引擎自带 WebUI 地址:引擎进程监听模型端口,其根路径即自带 WebUI 入口。
 *  引擎无 WebUI 时浏览器显示无法访问、无副作用,故入口常亮不做状态门控。 */
export function webuiUrl(port: number): string {
  return `http://127.0.0.1:${port}`;
}
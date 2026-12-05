import { createContext } from "react";

// Confirm 对话框命令式 API 的 context 载体(与组件同文件会触发 react-refresh
// only-export-components,故独立:dialog.tsx 渲染层 / use-confirm.ts 消费 hook)。
export interface ConfirmOptions {
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

/** 三态结果:true=确认钮;false=取消钮(显式选择);null=dismiss(Esc/点遮罩)。
 *  null 与 false 同为 falsy——`if (!ok) return` 式调用点零改动即「中止」;
 *  仅按钮本身是「数据选项」的对话框(如模型改名:迁移/不迁移)需单独判
 *  `=== null` 把 dismiss 与显式选择区分开(dismiss=中止整个操作)。 */
export type ConfirmFn = (opts: ConfirmOptions) => Promise<boolean | null>;

export const ConfirmContext = createContext<ConfirmFn | null>(null);

import { useContext } from "react";
import { ConfirmContext, type ConfirmOptions } from "@/lib/confirm";

/** 必须在 <ConfirmProvider> 内调用。三态结果:true=确认钮;false=取消钮;
 *  null=dismiss(Esc/点遮罩)。null 与 false 同为 falsy——`if (!ok) return` 式
 *  调用点无需改动;需区分「显式选择」与「dismiss 中止」处判 `=== null`。 */
export function useConfirm(): (opts: ConfirmOptions) => Promise<boolean | null> {
  const fn = useContext(ConfirmContext);
  if (!fn) throw new Error("useConfirm 必须在 <ConfirmProvider> 内使用");
  return fn;
}

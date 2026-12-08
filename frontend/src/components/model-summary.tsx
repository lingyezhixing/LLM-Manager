import { Link } from "react-router-dom";
import { Activity, ExternalLink } from "lucide-react";
import { Card, Loading } from "@/components/ui/card";
import { InfoTile } from "@/components/ui/info-tile";
import { byPort, idleText, pendingLabel, streamErrorText } from "@/lib/format";
import { webuiUrl } from "@/lib/webui";
import { useEventStream } from "@/lib/hooks/use-event-stream";
import { useNowTick } from "@/lib/hooks/use-now-tick";
import type { ModelInfo, ModelsResponse } from "@/lib/api";

/** 每个模型的尾部状态行,idle 由 last_access 本地 tick。 */
function activityText(m: ModelInfo, nowMs: number): string {
  if (m.pending > 0) return pendingLabel(m.pending);
  return idleText(m.last_access, nowMs);
}

/**
 * 模型状态摘要(概览)。订阅 /api/models/stream(事件驱动推送),
 * idle 本地 tick——无轮询。运行中模型行名称右侧带「打开 WebUI」入口
 * (与模型管理页 tab 行同款控件,新标签开模型端口)。
 */
export function ModelSummary() {
  const { data, error } = useEventStream<ModelsResponse>("/api/models/stream");
  const now = useNowTick(1000);

  if (error) return <p className="text-sm text-muted-foreground">{streamErrorText("模型")}</p>;
  if (!data) return <Loading />;

  const models: ModelInfo[] = data.data ?? [];
  const running = byPort(models.filter((m) => m.status === "routing"));
  const stopped = models.filter((m) => m.status === "stopped");
  const failed = models.filter((m) => m.status === "failed");

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Activity className="size-4 text-primary-accent" />
          模型摘要
        </h3>
        <Link to="/models" className="text-xs text-primary-accent hover:underline">管理全部 →</Link>
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        <InfoTile label="运行中" value={running.length} valueClass="text-success-accent" />
        <InfoTile label="已停止" value={stopped.length} />
        <InfoTile label="失败" value={failed.length} valueClass="text-destructive-accent" />
      </div>
      {running.length === 0 ? (
        <p className="text-sm text-muted-foreground">无运行中的模型</p>
      ) : (
        <div className="flex flex-col gap-2">
          {running.map((m) => {
            const extra = activityText(m, now);
            return (
              <div
                key={m.alias}
                className="flex items-center justify-between rounded-md border border-border-subtle px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="size-1.5 shrink-0 animate-dot-pulse rounded-full bg-success" />
                  <span className="truncate">{m.alias}</span>
                  {/* 引擎自带 WebUI 入口:与模型管理页 tab 行同款控件;行只列运行中模型,跳转恒通 */}
                  <button
                    type="button"
                    title={`打开引擎 WebUI(${webuiUrl(m.port)})`}
                    onClick={() => window.open(webuiUrl(m.port), "_blank", "noopener,noreferrer")}
                    className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-border-subtle px-2.5 py-1 text-dense text-muted-foreground transition-colors duration-(--motion-base) hover:bg-card-hover hover:text-foreground"
                  >
                    <ExternalLink className="size-3.5 shrink-0" />
                    打开 WebUI
                  </button>
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  端口 {m.port}{extra ? ` · ${extra}` : ""}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

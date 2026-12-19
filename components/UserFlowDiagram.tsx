import type { ProjectFlow, FlowRowNode } from "@/lib/projects";

function Node({ label, sub }: { label: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-black/15 bg-black/[0.02] px-4 py-3 w-[220px]">
      <p className="text-sm font-medium leading-snug">{label}</p>
      {sub && <p className="mt-0.5 text-[11px] text-black/40 leading-snug">{sub}</p>}
    </div>
  );
}

function RowNode({ label, sub, tag }: FlowRowNode) {
  return (
    <div className="rounded-xl border border-black/15 bg-black/[0.02] px-4 py-3 w-[200px] shrink-0">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug">{label}</p>
        {tag && (
          <span className="shrink-0 rounded border border-black/25 px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wide text-black/50">
            {tag}
          </span>
        )}
      </div>
      {sub && <p className="mt-0.5 text-[11px] text-black/40 leading-snug">{sub}</p>}
    </div>
  );
}

export default function UserFlowDiagram({ flow }: { flow: ProjectFlow }) {
  if (flow.rows) {
    return (
      <div>
        {flow.note && <p className="text-sm text-black/50 leading-relaxed max-w-2xl mb-6">{flow.note}</p>}
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 flex flex-col gap-5 min-w-0">
            {flow.rows.map((row, ri) => (
              <div key={ri} className="border border-black/10 rounded-xl p-4">
                <p className="text-xs font-mono uppercase tracking-widest text-black/40 mb-3">{row.label}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {row.nodes.map((node, ni) => (
                    <div key={ni} className="flex items-center gap-2">
                      <RowNode {...node} />
                      {ni < row.nodes.length - 1 && <span className="text-black/20 shrink-0">→</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {flow.aside && (
            <div className="lg:w-[220px] shrink-0 border border-black/10 rounded-xl p-4 h-fit">
              <p className="text-xs font-mono uppercase tracking-widest text-black/40 mb-3">{flow.aside.label}</p>
              <div className="flex flex-col gap-2">
                {flow.aside.items.map((item, ii) => (
                  <div key={ii} className="rounded-lg border border-black/10 px-3 py-2">
                    <p className="text-sm font-medium leading-snug">{item.label}</p>
                    {item.sub && <p className="mt-0.5 text-[11px] text-black/40 leading-snug">{item.sub}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      {flow.start?.map((node, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <Node {...node} />
          {(i < flow.start!.length - 1 || flow.decision) && <span className="text-black/25">↓</span>}
        </div>
      ))}

      {flow.decision && (
        <>
          <div className="h-24 w-24 shrink-0 border border-black/30 rotate-45 flex items-center justify-center my-2">
            <span className="-rotate-45 text-[10px] font-semibold text-center leading-tight px-2">
              {flow.decision}
            </span>
          </div>
          <span className="text-black/25">↓</span>
        </>
      )}

      {flow.branches && (
        <div className="flex flex-wrap justify-center gap-10">
          {flow.branches.map((branch, bi) => (
            <div key={bi} className="flex flex-col items-center gap-2">
              <span className="rounded-full bg-black text-white text-[10px] font-mono uppercase tracking-widest px-3 py-1">
                {branch.condition}
              </span>
              <span className="text-black/25">↓</span>
              {branch.nodes.map((node, ni) => (
                <div key={ni} className="flex flex-col items-center gap-2">
                  <Node {...node} />
                  {ni < branch.nodes.length - 1 && <span className="text-black/25">↓</span>}
                </div>
              ))}
              {branch.note && <p className="text-[11px] text-black/40 italic text-center">{branch.note}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import type { Block } from "../../content/types";
import { Md } from "../ui/Md";
import { Math } from "../ui/Math";
import { CheckBox } from "./CheckBox";
import { SimHost } from "../sims/SimHost";
import { useT } from "../../i18n/ui";

export function BlockRenderer({ block }: { block: Block }) {
  const { t } = useT();
  switch (block.type) {
    case "text":
      return (
        <div className="block-text prose">
          <Md text={block.md} />
        </div>
      );
    case "formula":
      return (
        <div className="block-formula">
          <Math tex={block.tex} display />
          {block.caption && (
            <div className="caption">
              <Md text={block.caption} />
            </div>
          )}
        </div>
      );
    case "keyIdea":
      return (
        <div className="key-idea">
          <div className="ki-title">{block.title ?? t("block.keyIdea")}</div>
          <div className="prose">
            <Md text={block.md} />
          </div>
        </div>
      );
    case "warning":
      return (
        <div className="warning-box">
          <div className="w-title">{block.title ?? t("block.warning")}</div>
          <div className="prose">
            <Md text={block.md} />
          </div>
        </div>
      );
    case "table":
      return (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i}>
                    <Md text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className={block.head[j] ? undefined : "td-head"}>
                      {block.head[j] && (
                        <span className="td-label">
                          <Md text={block.head[j]} />
                        </span>
                      )}
                      <span className="td-value">
                        <Md text={cell} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            {block.caption && <caption className="caption">{block.caption}</caption>}
          </table>
        </div>
      );
    case "example":
      return (
        <div className="example-box">
          <div className="ex-head">
            <span className="chip copper">{t("block.example")}</span>
            <span>
              <Md text={block.title} />
            </span>
          </div>
          <div className="ex-body prose">
            <Md text={block.md} />
          </div>
          {block.solution && (
            <div className="ex-solution prose">
              <Md text={block.solution} />
            </div>
          )}
        </div>
      );
    case "check":
      return <CheckBox question={block.question} />;
    case "sim":
      return <SimHost id={block.id} title={block.title} />;
    case "figure":
      return (
        <figure style={{ margin: 0 }}>
          <div dangerouslySetInnerHTML={{ __html: block.svg }} />
          {block.caption && (
            <figcaption className="small muted" style={{ marginTop: 6 }}>
              <Md text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    default:
      return null;
  }
}

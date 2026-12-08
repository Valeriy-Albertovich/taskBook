import remarkGfm from "remark-gfm";
import ReactMarkdown from "react-markdown";

const LANGS = { cpp: "C++", c: "C", txt: "Вывод" };

function CodeBlock({ lang, title, code }) {
  const lines = code.split("\n");
  return (
    <div className="code">
      <div className="code-head">
        <span>{title}</span>
        <span>{LANGS[lang] || lang}</span>
      </div>
      <pre className="code-body">
        {lines.map((l, i) => (
          <div className="code-line" key={i}>
            <span className="ln">{i + 1}</span>
            <span>{l || " "}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}

const components = {
  pre({ node }) {
    const codeEl = node.children[0];
    const cls = codeEl.properties?.className ?? [];
    const lang = String(cls.find((c) => String(c).startsWith("language-")) ?? "").slice(9);
    const text = codeEl.children.map((c) => c.value ?? "").join("").replace(/\n$/, "");
    return <CodeBlock lang={lang} title={codeEl.data?.meta ?? ""} code={text} />;
  },
  blockquote({ children }) {
    return (
      <aside className="note">
        <strong className="note-label">Важно</strong>
        <div>{children}</div>
      </aside>
    );
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
};

export default function Markdown({ children }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
    </div>
  );
}
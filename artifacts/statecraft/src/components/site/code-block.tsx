import { Highlight, type PrismTheme } from "prism-react-renderer";

const theme: PrismTheme = {
  plain: { color: "var(--syn-plain)" },
  styles: [
    { types: ["comment", "prolog"], style: { color: "var(--syn-comment)" } },
    { types: ["keyword", "tag", "operator"], style: { color: "var(--syn-keyword)" } },
    { types: ["string", "attr-value", "template-string"], style: { color: "var(--syn-string)" } },
    { types: ["function", "class-name", "attr-name", "property"], style: { color: "var(--syn-fn)" } },
    { types: ["punctuation"], style: { color: "var(--syn-punct)" } },
    { types: ["number", "boolean"], style: { color: "var(--syn-num)" } },
  ],
};

export function CodeBlock({ code, language = "tsx", numbered = false }: { code: string; language?: string; numbered?: boolean }) {
  return (
    <Highlight code={code.trimEnd()} language={language} theme={theme}>
      {({ tokens, getLineProps, getTokenProps }) => (
        <pre className="max-h-[560px] overflow-auto rounded-[12px] bg-well py-5 font-mono text-[13px] leading-6" tabIndex={0}>
          <code className="block w-max min-w-full">
            {tokens.map((line, index) => (
              <div key={index} {...getLineProps({ line })} className="flex px-5">
                {numbered && <span aria-hidden="true" className="mr-5 w-7 shrink-0 select-none text-right text-faint">{index + 1}</span>}
                <span className="whitespace-pre">
                  {line.map((token, i) => <span key={i} {...getTokenProps({ token })} />)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      )}
    </Highlight>
  );
}

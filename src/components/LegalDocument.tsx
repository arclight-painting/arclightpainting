import ReactMarkdown from "react-markdown";

/** Renders a legal document exactly as written in the master text. */
export default function LegalDocument({ body }: { body: string }) {
  return <ReactMarkdown components={{
    h1: ({ children }) => <h1 className="text-4xl font-bold mb-8">{children}</h1>,
    h2: ({ children }) => <h2 className="text-xl font-bold mb-4 mt-8 border-t border-border pt-6">{children}</h2>,
    p: ({ children }) => <p className="mb-4 whitespace-pre-line text-muted-foreground">{children}</p>,
    ul: ({ children }) => <ul className="mb-6 list-disc space-y-2 pl-6 text-muted-foreground">{children}</ul>,
  }}>{body}</ReactMarkdown>;
}

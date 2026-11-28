import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

interface MarkdownArticleProps {
  content: string;
}

const mdxComponents = {
  table: ({ children }: { children: React.ReactNode }) => (
    <div className="my-10 overflow-x-auto rounded-lg border border-stone-200/10">
      <table className="min-w-[720px] border-collapse text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }: { children: React.ReactNode }) => (
    <thead className="bg-[#181b21]">{children}</thead>
  ),
  tbody: ({ children }: { children: React.ReactNode }) => (
    <tbody className="divide-y divide-stone-200/10">{children}</tbody>
  ),
  tr: ({ children }: { children: React.ReactNode }) => (
    <tr className="border-b border-stone-200/10 transition-colors duration-150 hover:bg-[#181b21] last:border-b-0">
      {children}
    </tr>
  ),
  th: ({ children }: { children: React.ReactNode }) => (
    <th className="border-b border-stone-200/12 px-4 py-3 text-left font-mono text-[10px] tracking-[0.18em] text-stone-300 uppercase">
      {children}
    </th>
  ),
  td: ({ children }: { children: React.ReactNode }) => (
    <td className="align-top px-4 py-3 leading-7 text-slate-300">{children}</td>
  ),
  caption: ({ children }: { children: React.ReactNode }) => (
    <caption className="px-4 py-3 text-left text-xs tracking-[0.05em] text-stone-500 caption-bottom">
      {children}
    </caption>
  ),
};

export function MarkdownArticle({ content }: MarkdownArticleProps) {
  return (
    <article className="border-t border-stone-200/10 pt-8">
      <div className="prose prose-invert max-w-[70ch] prose-headings:font-serif prose-headings:text-stone-100 prose-h2:mt-10 prose-h2:border-l-2 prose-h2:border-amber-500/70 prose-h2:pl-4 prose-h2:text-2xl prose-h3:text-xl prose-p:text-[15px] prose-p:leading-8 prose-p:text-slate-300 prose-strong:text-amber-100 prose-a:text-amber-300 prose-a:no-underline hover:prose-a:text-amber-200 prose-blockquote:rounded-r-md prose-blockquote:border-l-2 prose-blockquote:border-amber-500/60 prose-blockquote:bg-[#181b21] prose-blockquote:px-5 prose-blockquote:py-3 prose-blockquote:text-stone-300 prose-code:rounded prose-code:bg-[#181b21] prose-code:px-1.5 prose-code:py-0.5 prose-code:text-amber-100 prose-code:before:content-[''] prose-code:after:content-[''] prose-li:text-slate-300 prose-hr:border-stone-200/10 overflow-hidden">
        <MDXRemote
          source={content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug],
            },
          }}
        />
      </div>
    </article>
  );
}

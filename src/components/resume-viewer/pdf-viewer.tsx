import { localEngine } from "@embedpdf/engine";
import { PageView } from "@embedpdf/react/page-view";
import { RenderLayer, renderPlugin } from "@embedpdf/react/render";
import { DocumentGate, usePageList, Viewer } from "@embedpdf/react/runtime";
import { createClientOnlyFn } from "@tanstack/react-start";

import { ui_error_unexpected } from "@/paraglide/messages.js";

import ResumeViewerSkeleton from "./skeleton";

const createEngine = createClientOnlyFn(() =>
  localEngine({ defaultFallbackFonts: false })
);
const plugins = [renderPlugin({ fullPage: { maxWidth: 1280 } })];

interface ResumePdfViewerProps {
  className?: string;
  url: string;
}

const ResumeViewerError = () => (
  <p className="p-4 text-center text-muted-foreground text-sm">
    {ui_error_unexpected()}
  </p>
);

const ResumePages = () => {
  const pages = usePageList();

  return (
    <div className="flex h-full flex-col gap-2.5 overflow-auto p-2.5">
      {pages.map((page) => (
        <PageView
          className="mx-auto shrink-0"
          key={page.ref.objectNumber}
          page={page.ref}
          width={page.size.width}
        >
          <RenderLayer />
        </PageView>
      ))}
    </div>
  );
};

export default function ResumePdfViewer({
  className,
  url,
}: ResumePdfViewerProps) {
  return (
    <div className={className}>
      <Viewer
        engine={createEngine}
        fallback={<ResumeViewerSkeleton />}
        initialDocuments={[{ source: { kind: "url", url } }]}
        page={{ shadow: "none" }}
        plugins={plugins}
        renderError={() => <ResumeViewerError />}
      >
        <DocumentGate
          error={() => <ResumeViewerError />}
          fallback={<ResumeViewerSkeleton />}
        >
          <ResumePages />
        </DocumentGate>
      </Viewer>
    </div>
  );
}

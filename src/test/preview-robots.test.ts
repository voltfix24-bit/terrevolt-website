import { describe, expect, it } from "vitest";

import { isPreviewHostname } from "@/hooks/usePageMeta";

describe("preview-detectie voor robots-meta", () => {
  it("noindex-t klassieke en genummerde draftpreviews", () => {
    expect(isPreviewHostname("id-preview--114e0361-3feb-41c9-9cc2-4ee83a6c5558.lovable.app")).toBe(true);
    expect(isPreviewHostname("id-preview-1--114e0361-3feb-41c9-9cc2-4ee83a6c5558.lovable.app")).toBe(true);
    expect(isPreviewHostname("id-preview-12--114e0361-3feb-41c9-9cc2-4ee83a6c5558.lovable.app")).toBe(true);
  });

  it("noindex-t overige preview- en sandboxhosts", () => {
    expect(isPreviewHostname("localhost")).toBe(true);
    expect(isPreviewHostname("127.0.0.1")).toBe(true);
    expect(isPreviewHostname("project--114e0361-3feb-41c9-9cc2-4ee83a6c5558.lovableproject.com")).toBe(true);
    expect(isPreviewHostname("abc123.sandbox.lovable.dev")).toBe(true);
  });

  it("laat echte productiedomeinen indexeerbaar", () => {
    expect(isPreviewHostname("terrevolt.nl")).toBe(false);
    expect(isPreviewHostname("www.terrevolt.nl")).toBe(false);
    expect(isPreviewHostname("terrevolt.lovable.app")).toBe(false);
  });
});

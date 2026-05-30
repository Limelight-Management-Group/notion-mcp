export function pageTitle(page: any): string {
  const properties = page.properties ?? {};
  for (const property of Object.values(properties) as any[]) {
    if (property.type === "title") {
      return property.title.map((part: any) => part.plain_text).join("") || "Untitled";
    }
  }
  return "Untitled";
}

export function searchResultSummary(page: any): string | undefined {
  const title = pageTitle(page);
  return title === "Untitled" ? undefined : `Notion ${page.object} titled "${title}".`;
}

export function mapSearchResult(result: any) {
  return {
    title: pageTitle(result),
    pageId: result.id,
    type: result.object,
    url: result.url,
    lastEditedTime: result.last_edited_time,
    summary: searchResultSummary(result)
  };
}

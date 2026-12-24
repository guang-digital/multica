export function daemonRuntimesDocsHref(_language?: string): string {
  return "/";
}

export function customRuntimeDocsHref(_language?: string): string {
  return daemonRuntimesDocsHref();
}

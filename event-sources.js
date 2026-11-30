// A later notice can change admission or traffic while the original dates still apply.
export function eventSources(event) {
  return [
    { ...event.source, reviewedAt: event.reviewedAt },
    ...(event.additionalSources ?? []),
  ];
}

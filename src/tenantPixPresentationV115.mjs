// Presentation only: the environment is taken from the server response, not a credential or a UI toggle.
export function pixPresentation(status, payment) {
  return {
    isTestSelected: status?.selected_environment === 'test',
    isTestPayment: payment?.environment === 'test',
  };
}
// Absolute deadline prevents drift after the tab is suspended. Invalid/missing timestamps fail closed.
export function pixSecondsRemaining(expiresAt, now = Date.now()) {
  if (typeof expiresAt !== 'string' || !Number.isFinite(now)) return 0;
  const end = Date.parse(expiresAt);
  return Number.isFinite(end) ? Math.max(0, Math.ceil((end - now) / 1000)) : 0;
}

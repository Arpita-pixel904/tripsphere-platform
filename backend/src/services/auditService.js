import { store } from "../store/memoryStore.js";

export function recordAuditEvent({ actor, action, resource, metadata = {} }) {
  const entry = {
    id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    actor: actor || "system",
    action,
    resource,
    metadata,
    timestamp: new Date().toISOString(),
  };

  store.auditLogs.unshift(entry);
  return entry;
}
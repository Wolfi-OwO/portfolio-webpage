# Use Case: Following Service Status

## UC-20: See whether a service is up

**Actor:** Visitor

**Main flow:**

1. Visitor opens the status page.
2. System shows each monitored service, its current state and its uptime history.
3. Visitor reads past incidents, grouped by day.

**Alternate flows:**

- A service that is scaled to zero counts as available, not as down.

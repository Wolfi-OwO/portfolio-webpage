# Use Case: Administration

## UC-30: Sign in

**Actor:** Owner

**Main flow:**

1. Owner signs in with a password or a registered passkey.
2. System issues a token for the admin routes.

**Alternate flows:**

- Repeated failed attempts are rate limited.

## UC-31: Manage content

**Actor:** Owner

**Main flow:**

1. Owner creates, changes or deletes projects and services.
2. Owner removes attachments that are no longer used.

## UC-32: Manage monitors

**Actor:** Owner

**Main flow:**

1. Owner adds or changes a monitored service.
2. The timer job checks it and the status page shows the result.

## UC-33: Manage passkeys

**Actor:** Owner

**Main flow:**

1. Owner lists the registered passkeys.
2. Owner registers a new one or removes an old one.

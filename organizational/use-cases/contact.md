# Use Case: Getting in Touch

## UC-10: Contact the owner

**Actor:** Visitor

**Main flow:**

1. Visitor opens the contact page.
2. Visitor writes by e-mail or through GitHub.

## UC-11: Read and delete messages

**Actor:** Owner

**Main flow:**

1. Owner requests the stored messages.
2. Owner deletes a message that is dealt with.

**Alternate flows:**

- Without a valid admin token the request is refused.

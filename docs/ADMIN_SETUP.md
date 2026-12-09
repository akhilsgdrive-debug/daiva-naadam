# Administrator Setup

Admin access uses the Firebase Authentication custom claim `admin: true`. The frontend never trusts a Firestore profile field, query parameter or browser storage value for authorisation. Firestore and Storage rules independently verify the same server-issued claim.

## First administrator

1. Finish Firebase setup and enable Email/Password.
2. Register the intended administrator through the website and verify the email.
3. Download a service account only to a secure local machine. Do not put it in this repository.
4. Install the Admin SDK temporarily and run the provisioning script:

```bash
npm install firebase-admin
node scripts/provision-admin.mjs admin@example.com /secure/path/service-account.json
```

5. Delete or secure the downloaded service account file. Sign out and back in so the ID token receives the new claim.

## Later administrators

The callable `provisionAdmin` function requires the caller already to have `admin: true`. Build an internal administrative caller if delegation is needed. It is intentionally not exposed as a public dashboard button.

## Controls

- Public users can read only published content.
- Administrators can read drafts and create, update or delete managed content.
- Media uploads accept images under 10 MB or audio under 100 MB.
- User profiles cannot contain an admin field under the rules.
- Removing an administrator requires the Firebase Admin SDK and a fresh login token.

# Admin Setup

DAIVA NAADAM protects the admin dashboard with Firebase custom claims.

## Admin security model

- The `/admin` route is protected in the frontend.
- Firestore and Storage writes for content require `request.auth.token.admin == true`.
- Users cannot become admins by editing their Firestore profile.
- The `users/{uid}` create rule rejects `admin`, `role` and `claims` fields.
- Admin media uploads go to Firebase Storage and are restricted by Storage rules.
- Admin audit records are server-written only.

## First admin provisioning

The first admin must be provisioned outside the public frontend because no admin exists yet.

### Option A: Firebase Admin SDK local script

Create a temporary local script outside the repository, with your service account kept outside Git:

```js
import admin from 'firebase-admin';
import serviceAccount from './service-account.json' assert { type: 'json' };

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
await admin.auth().setCustomUserClaims('USER_UID_HERE', { admin: true });
console.log('Admin claim set');
```

Run it locally, then delete the service account file from the machine if no longer needed.

Never commit the service-account file.

### Option B: Cloud Shell

Use Google Cloud Shell with Firebase Admin SDK access and run the same `setCustomUserClaims` call.

## Additional admins

After the first admin exists:

1. The new admin creates an email/password account.
2. Existing admin gets their Firebase ID token.
3. Existing admin calls the `provisionAdmin` Function with the target UID.

Example request:

```bash
curl -X POST "https://asia-south1-YOUR_PROJECT.cloudfunctions.net/provisionAdmin" \
  -H "Authorization: Bearer EXISTING_ADMIN_ID_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"uid":"TARGET_USER_UID"}'
```

The Function verifies the caller has `admin: true`, sets the target user's custom claim, and writes an `adminAudit` record.

## Admin dashboard capabilities

The dashboard currently supports:

- Overview counts.
- Creating and editing content records.
- Publishing and unpublishing content.
- Content image/audio upload through Storage.
- SEO title and description fields.
- Recent article list.
- Deleting article drafts.

## Content publishing rules

Admins are responsible for source accuracy.

Do not publish:

- Fabricated Sanskrit/Telugu verses.
- Temple timings or prices unless verified from an official source.
- Copyrighted devotional audio without permission.
- External image URLs that may break.
- API keys or secrets.

Use draft status for content that has not been verified.

# Odetta Safety System — v2.2

Mobile-first offline PWA for private safety planning, emergency call shortcuts, medical alerts to trusted contacts, manual check-ins, incident notes, and encrypted local records.

## Deploy
Open Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save. Open the resulting HTTPS URL in Safari or Chrome and add it to the Home Screen.

## Emergency actions (Indonesia)
- Medical emergency / ambulance: 119 (PSC 119).
- General emergency: 112 where active.
- Police: 110.
The app opens the phone dialer or messaging app only after a tap. It cannot dispatch an ambulance, automatically call, send messages, share GPS, or alert contacts in the background. In a medical emergency, call 119 immediately and do not delay care to use the app.

## Privacy and security
Records are encrypted locally in IndexedDB using PBKDF2-SHA-256 (310,000 iterations) and AES-256-GCM. There are no app API calls, analytics, or third-party scripts. Keep encrypted backups. Do not commit real records, backups, or passphrases.

## Limitations
No independent professional security audit or real-device testing has been completed. Browser storage can be evicted; device compromise or malicious code updates can defeat client-side protections. Test with non-sensitive records first. This app is not an emergency service or a replacement for a real safety plan.

/**
 * Manual test checklist for SettingsForm
 *
 * Run the app: npm run dev → open /settings
 *
 * 1. Empty required fields
 *    - Leave Full Name and Email blank, click "Save settings".
 *    - Expect: inline "Full name is required" and "Email is required" under each field.
 *    - Expect: submit button becomes disabled while errors are present.
 *
 * 2. Invalid email format
 *    - Enter a name and an invalid email (e.g. "not-an-email"), submit.
 *    - Expect: "Please enter a valid email address" under Email with role="alert".
 *    - Expect: aria-invalid="true" on the email input.
 *
 * 3. Valid submission
 *    - Enter a full name, valid email (e.g. user@example.com), pick any notification option, submit.
 *    - Expect: green success message ("Your settings have been saved successfully.").
 *    - Expect: form fields reset to empty / default (Notification Preference → Email).
 *    - Expect: no error messages visible; submit button enabled again.
 *
 * 4. Keyboard accessibility
 *    - Tab through the form: Full Name → Email → Notification Preference → Save settings.
 *    - Expect: visible focus ring on each control; tab order matches visual order.
 *    - With a screen reader (or browser a11y inspector): each input is announced with its
 *      linked label; error messages are exposed as alerts when validation fails.
 */

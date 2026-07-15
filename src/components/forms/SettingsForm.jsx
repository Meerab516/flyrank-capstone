import { useState } from 'react';
import { validateField, validateSettingsForm } from '../../utils/validation';
import './SettingsForm.css';

const INITIAL_FORM = {
  displayName: '',
  email: '',
  bio: '',
  website: '',
  theme: 'system',
  notifications: true,
};

export default function SettingsForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null);

  function updateField(name, value) {
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }
  }

  function handleBlur(name) {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, formData[name]),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setStatus(null);

    const nextErrors = validateSettingsForm(formData);
    setErrors(nextErrors);
    setTouched({
      displayName: true,
      email: true,
      bio: true,
      website: true,
    });

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please fix the errors below.' });
      return;
    }

    setStatus({ type: 'success', message: 'Settings saved successfully.' });
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="settings-form__section">
        <legend>Profile</legend>

        <div className="form-field">
          <label htmlFor="displayName">Display name</label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            value={formData.displayName}
            onChange={(e) => updateField('displayName', e.target.value)}
            onBlur={() => handleBlur('displayName')}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? 'displayName-error' : undefined}
            autoComplete="name"
          />
          {errors.displayName && (
            <p id="displayName-error" className="form-error" role="alert">
              {errors.displayName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            autoComplete="email"
          />
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="bio">Bio</label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            value={formData.bio}
            onChange={(e) => updateField('bio', e.target.value)}
            onBlur={() => handleBlur('bio')}
            aria-invalid={Boolean(errors.bio)}
            aria-describedby={errors.bio ? 'bio-error' : undefined}
            placeholder="Tell us a little about yourself (optional)"
          />
          {errors.bio && (
            <p id="bio-error" className="form-error" role="alert">
              {errors.bio}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="url"
            value={formData.website}
            onChange={(e) => updateField('website', e.target.value)}
            onBlur={() => handleBlur('website')}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? 'website-error' : undefined}
            placeholder="https://example.com (optional)"
          />
          {errors.website && (
            <p id="website-error" className="form-error" role="alert">
              {errors.website}
            </p>
          )}
        </div>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Preferences</legend>

        <div className="form-field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            name="theme"
            value={formData.theme}
            onChange={(e) => updateField('theme', e.target.value)}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="form-field form-field--checkbox">
          <input
            id="notifications"
            name="notifications"
            type="checkbox"
            checked={formData.notifications}
            onChange={(e) => updateField('notifications', e.target.checked)}
          />
          <label htmlFor="notifications">Email notifications</label>
        </div>
      </fieldset>

      {status && (
        <p
          className={`form-status form-status--${status.type}`}
          role={status.type === 'error' ? 'alert' : 'status'}
        >
          {status.message}
        </p>
      )}

      <button type="submit" className="settings-form__submit">
        Save settings
      </button>
    </form>
  );
}

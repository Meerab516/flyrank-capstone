import { useState } from 'react';
import {
  validateSettingsForm,
  hasValidationErrors,
} from '../../utils/validation';
import './SettingsForm.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  notificationPreference: 'Email',
};

export default function SettingsForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const submitDisabled = hasValidationErrors(errors);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextFormData = { ...formData, [name]: value };

    setFormData(nextFormData);
    setSuccessMessage('');

    if (Object.keys(errors).length > 0) {
      setErrors(validateSettingsForm(nextFormData));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateSettingsForm(formData);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    setSuccessMessage('Your settings have been saved successfully.');
    setFormData(INITIAL_FORM);
    setErrors({});
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      {successMessage && (
        <p className="form-status form-status--success" role="status">
          {successMessage}
        </p>
      )}

      <fieldset className="settings-form__section">
        <legend>Account details</legend>

        <div className="form-field">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            aria-invalid={errors.fullName ? 'true' : 'false'}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            autoComplete="name"
          />
          {errors.fullName && (
            <p id="fullName-error" className="form-error" role="alert">
              {errors.fullName}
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
            onChange={handleChange}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
            autoComplete="email"
          />
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Preferences</legend>

        <div className="form-field">
          <label htmlFor="notificationPreference">Notification Preference</label>
          <select
            id="notificationPreference"
            name="notificationPreference"
            value={formData.notificationPreference}
            onChange={handleChange}
          >
            <option value="Email">Email</option>
            <option value="SMS">SMS</option>
            <option value="None">None</option>
          </select>
        </div>
      </fieldset>

      <button
        type="submit"
        className="settings-form__submit"
        disabled={submitDisabled}
      >
        Save settings
      </button>
    </form>
  );
}

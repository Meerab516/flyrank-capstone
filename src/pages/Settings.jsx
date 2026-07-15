import SettingsForm from '../components/forms/SettingsForm';

export default function Settings() {
  return (
    <div className="settings-page">
      <header className="settings-page__header">
        <h1>Settings</h1>
        <p>Update your account details and notification preferences.</p>
      </header>
      <SettingsForm />
    </div>
  );
}

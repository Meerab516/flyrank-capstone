import SettingsForm from '../components/forms/SettingsForm';

export default function Settings() {
  return (
    <section className="settings-page">
      <header className="settings-page__header">
        <h1>Settings</h1>
        <p>Update your profile and app preferences.</p>
      </header>
      <SettingsForm />
    </section>
  );
}

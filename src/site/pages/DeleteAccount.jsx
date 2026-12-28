import { Layout } from '../Layout.jsx';
import { Icon } from '../shared.jsx';
import { SITE } from '../site.js';

// The "Delete account URL" on VepiFind's Google Play listing (Data safety). Google requires it to
// name the app and developer, show the steps to delete an account, and say which data is deleted,
// which is kept and for how long. The in-app steps match Account → Settings in the app; if the app
// changes, update them here.
const requestMail = `mailto:${SITE.email}?subject=${encodeURIComponent('Delete my VepiFind account')}&body=${encodeURIComponent('Hi Sande Technologies,\n\nPlease delete my VepiFind account and its data.\n\nEmail address of my VepiFind account: \nFull name on the account: \n\nThanks.')}`;

const inApp = [
  <>Open VepiFind on your phone and sign in.</>,
  <>Tap <strong>Account</strong> in the menu at the bottom of the screen.</>,
  <>Tap <strong>Settings</strong>.</>,
  <>Under <strong>Account</strong>, tap <strong>Delete Account</strong>.</>,
  <>Tap <strong>Delete Account</strong>, then <strong>Yes, Delete Forever</strong> to confirm.</>,
];

const deleted = [
  ['Your login', 'your email address and password, or the link to your Google account if you signed up with Google'],
  ['Your profile', 'name, email address, phone number, location, profession, education, work history, skills, job preferences, and LinkedIn and portfolio links'],
  ['Your documents', 'the CVs and certificates attached to your profile'],
  ['Your activity', 'saved jobs and the applications in your tracker'],
  ['Notifications', 'your notification settings and the token used to send job alerts to your phone'],
];

const kept = [
  ['Applications you already sent', 'When you apply for a job, your CV and cover letter go to the employer by email or through their website. The employer holds those copies, not us, so ask the employer if you want them removed.'],
  ['Crash reports and app usage statistics', 'These are linked to a random account number, not your name or email address. Google Firebase deletes them automatically: crash reports after 90 days and usage statistics after at most 14 months.'],
  ['Sign-up security records', 'The email address and device identifier recorded when you signed up, used to stop fake and repeated sign-ups. Deleted within 90 days.'],
  ['Backups', 'Deleted data can stay in our database backups until those backups are replaced, within 90 days.'],
  ['Records the law requires', 'If the law requires us to keep some information, for example to deal with a legal claim, we keep only that information, only for as long as the law requires.'],
];

export default function DeleteAccount({ route }) {
  return <Layout route={route}>
    <article className="legal">
      <header className="legal-head">
        <p className="eyebrow">VepiFind</p>
        <h1>Delete your VepiFind account</h1>
      </header>
      <div className="legal-body glass">
        <p className="legal-summary">VepiFind is a job search app made by <strong>{SITE.name}</strong>. You can delete your VepiFind account and its data at any time, in the app or by email. Deleting your account can’t be undone.</p>

        <section aria-labelledby="in-app">
          <h2 id="in-app">Delete your account in the app</h2>
          <ol className="del-steps">{inApp.map((s, i) => <li key={i}>{s}</li>)}</ol>
          <p>Your account and data are deleted straight away, and you’re signed out.</p>
        </section>

        <section aria-labelledby="by-email">
          <h2 id="by-email">Ask us to delete it by email</h2>
          <p>Use this if you no longer have the app or can’t sign in.</p>
          <ol className="del-steps">
            <li>Email <a href={requestMail}>{SITE.email}</a> with the subject <strong>Delete my VepiFind account</strong>. Send it from the email address you use for VepiFind if you can.</li>
            <li>Include the email address of your VepiFind account and the name on it.</li>
            <li>If your email comes from a different address, we write to your account’s email address and ask you to confirm. This stops anyone else from deleting your account.</li>
            <li>We delete your account within 7 days of confirming the request and email you when it’s done.</li>
          </ol>
          <p><a className="btn btn-primary" href={requestMail}>Email a deletion request <Icon n="mail" /></a></p>
        </section>

        <section aria-labelledby="deleted">
          <h2 id="deleted">What we delete</h2>
          <p>When you delete your account, we delete:</p>
          <ul>{deleted.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ul>
          <p>Deleting in the app also clears the VepiFind data stored on your phone. Files you saved to your phone yourself, such as downloaded cover letters, stay there until you delete them or uninstall the app.</p>
        </section>

        <section aria-labelledby="kept">
          <h2 id="kept">What we keep, and for how long</h2>
          <ul>{kept.map(([t, d]) => <li key={t}><strong>{t}:</strong> {d}</li>)}</ul>
        </section>

        <section aria-labelledby="some-data">
          <h2 id="some-data">Delete some of your data and keep your account</h2>
          <p>In the app, tap <strong>Account</strong>, then:</p>
          <ul>
            <li><strong>Edit Profile</strong> to change or clear your personal details</li>
            <li><strong>CVs &amp; Certificates</strong> to delete individual CVs and certificates</li>
            <li><strong>Saved Jobs</strong> to remove jobs you saved</li>
          </ul>
          <p>To have other data deleted without closing your account, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and tell us what you want removed.</p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">Contact</h2>
          <p><strong>{SITE.name}</strong>, {SITE.city}, {SITE.country}</p>
          <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={`tel:${SITE.phoneE164}`}>{SITE.phone}</a>.</p>
        </section>
      </div>
      <p className="legal-links">
        <a className="link" href="/products/vepifind/">Back to the VepiFind app</a>
        <a className="link" href="/products/vepifind/privacy-policy/">VepiFind privacy policy</a>
        <a className="link" href="/products/vepifind/terms/">VepiFind terms of service</a>
      </p>
    </article>
  </Layout>;
}

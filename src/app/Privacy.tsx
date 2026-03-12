import LegalLayout from './components/LegalLayout';
import { Helmet } from 'react-helmet-async';

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy">
      <Helmet>
        <title>Privacy Policy | Sody</title>
        <meta name="description" content="Privacy Policy for Sody (SIA 'PET A CAT'). Learn how we collect, use, and protect your personal data and your GDPR rights." />
      </Helmet>
      <section>
        <p className="mb-4">Last Updated: March 12, 2026</p>
        <p>
          At Sody (SIA "PET A CAT"), we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. As a company based in Latvia, we comply with the General Data Protection Regulation (GDPR) and other applicable data protection laws.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">1. Information We Collect</h2>
        <p className="mb-4">
          We collect information about you in a variety of ways. This includes:
        </p>
        <ul className="list-disc pl-6 space-y-2 font-secondary-regular text-black/70">
          <li><strong>Personal Data:</strong> Specifically, your email address when you voluntarily sign up for our newsletter or contact us.</li>
          <li><strong>Derivative & Analytics Data:</strong> We use <strong>Google Analytics</strong> to understand how our site is used. This includes your IP address, browser type, and operating system.</li>
          <li><strong>Cookies:</strong> We use <strong>Advertising Cookies</strong> and functional cookies to enhance your experience and provide relevant content.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">2. Use of Your Information</h2>
        <p>
          We use the information collected via the Site to:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2 font-secondary-regular text-black/70">
          <li>Manage your newsletter subscription and send updates.</li>
          <li>Monitor and analyze usage and trends to improve our services via Google Analytics.</li>
          <li>Deliver relevant advertising and marketing content.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">3. Your GDPR Rights</h2>
        <p>
          As an EU-based entity, we respect your rights under the GDPR:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2 font-secondary-regular text-black/70">
          <li><strong>Right to Access:</strong> You can request a copy of your personal data.</li>
          <li><strong>Right to Rectification:</strong> You can ask us to correct inaccurate information.</li>
          <li><strong>Right to Erasure:</strong> You can ask us to delete your data ("right to be forgotten").</li>
          <li><strong>Right to Withdraw Consent:</strong> You can unsubscribe from our newsletter at any time.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">4. Contact Us</h2>
        <p>
          If you have questions or comments about this Privacy Policy, please contact us at:
        </p>
        <div className="mt-4 p-6 bg-black/5 rounded-lg font-secondary-regular">
          <p><strong>SIA "PET A CAT"</strong></p>
          <p>Registration No.: 40203722422</p>
          <p>VAT: LV40203722422</p>
          <p>Tehnikas iela 2B</p>
          <p>Kuldīga, Kuldīgas nov., LV-3301</p>
          <p>Latvia, EU</p>
          <p className="mt-2">Email: meow@sodysodas.com</p>
        </div>
      </section>
    </LegalLayout>
  );
}

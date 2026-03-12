import LegalLayout from './components/LegalLayout';
import { Helmet } from 'react-helmet-async';

export default function Terms() {
  return (
    <LegalLayout title="Terms & Conditions">
      <Helmet>
        <title>Terms & Conditions | Sody</title>
        <meta name="description" content="Terms and Conditions for Sody (SIA 'PET A CAT'). Read our intellectual property rights and user representations." />
      </Helmet>
      <section>
        <p className="mb-4">Last Updated: March 12, 2026</p>
        <p>
          These Terms and Conditions constitute a legally binding agreement made between you and SIA "PET A CAT" (“we,” “us” or “our”), concerning your access to and use of our website.
        </p>
        <p className="mt-4">
          You agree that by accessing the Site, you have read, understood, and agree to be bound by all of these Terms and Conditions. If you do not agree with all of these terms and conditions, then you are expressly prohibited from using the site and you must discontinue use immediately.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">1. Intellectual Property Rights</h2>
        <p>
          The Site is the proprietary property of SIA "PET A CAT" and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">2. User Representations</h2>
        <p>
          By using the Site, you represent and warrant that:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2 font-secondary-regular text-black/70">
          <li>All registration information you submit will be true, accurate, current, and complete.</li>
          <li>You have the legal capacity and you agree to comply with these Terms and Conditions.</li>
          <li><strong>Age Requirement:</strong> If you are accessing the site from Latvia, you must be <strong>18 years of age or older</strong>. If accessing from abroad, you must meet the legal requirements of your local jurisdiction.</li>
          <li>You will not access the Site through automated or non-human means.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">3. Governing Law</h2>
        <p>
          These Terms and Conditions and your use of the Site are governed by and construed in accordance with the laws of <strong>Latvia</strong> and the <strong>European Union</strong>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-primary mb-4">4. Contact Us</h2>
        <p>
          If you have any questions or complaints regarding the Site, please contact us at:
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

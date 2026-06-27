import { getDonations, Donation } from '@/lib/googleSheets';
import { Heart, Database, Key, Globe, Settings, Code, ExternalLink } from 'lucide-react';

export const revalidate = 60; // ISR: Revalidate every 60 seconds

export default async function Page() {
  let donations: Donation[] = [];
  let errorType: 'MISSING_CREDENTIALS' | 'API_ERROR' | null = null;

  try {
    donations = await getDonations();
  } catch (error: any) {
    if (error.message === 'MISSING_CREDENTIALS') {
      errorType = 'MISSING_CREDENTIALS';
    } else {
      errorType = 'API_ERROR';
    }
  }

  const GOAL = 4500000;
  const totalRaised = donations.reduce((acc, donation) => {
    const numericString = donation.amount.replace(/[^0-9.]/g, '');
    const value = parseFloat(numericString);
    return acc + (isNaN(value) ? 0 : value);
  }, 0);
  const progressPercentage = Math.min(100, Math.round((totalRaised / GOAL) * 100));

  if (errorType) {
    return <SetupGuide errorType={errorType} />;
  }

  return (
    <div className="relative min-h-screen bg-gray-50 font-sans">
      {/* Fixed Background Image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/bg.jpg')",
          opacity: 0.1
        }}
      />

      <div className="relative z-10">
        <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-start">

            {/* Left Column - Details */}
            <div className="lg:w-1/2 lg:sticky lg:top-12">
              <div className="text-left mb-8">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  තරුණ ජීවිතයකට අලුත් බලාපොරොත්තවක් වෙමු.
                </h1>


                <div className="mt-8 text-lg text-gray-700 space-y-4">
                  <p>
                    මීට වසර දෙකකට පමන පෙර හදිස්සි අනතුරක් නිසා ශල්‍යකර්මයක් මගින් ඉසුරුගේ එක් පාදයක් ඉවත් කිරීමට සිදුවිය.
                    එහි එක් අදියරයක් අවසන් වූ අතර දැන් දෙවනි අදියරය සදහා සූදානම් විය යුතුවේ.
                    ඒ සදහා පින්වත් ඔබගේ උදව් අපහට අවශ්‍ය කර තිබේ.
                  </p>
                  <p>
                    පහත සදහන් ගිණුම් අංකයට ඔබගේ උපකාර කල හැකිය.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-6 my-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 text-left hover:shadow-md transition-shadow">
                      <p className="font-semibold text-gray-900">A.G.I.N. Indrarathna</p>
                      <p className="text-blue-600 font-mono text-2xl mt-2 mb-1">8008077208</p>
                      <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        Commercial Bank - Kandy
                      </p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 text-left hover:shadow-md transition-shadow">
                      <p className="font-semibold text-gray-900">A.G.I.N. Indrarathna</p>
                      <p className="text-blue-600 font-mono text-2xl mt-2 mb-1">115052476632</p>
                      <p className="text-sm text-gray-500 font-medium flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        Sampath Bank - Pilimathalawa
                      </p>
                    </div>
                  </div>
                  <p className="font-medium">
                    වැඩි විස්තර සදහා පහත දුරකතන අංකයට කතා කරන්න:<br />
                    <a href="tel:0778011090" className="text-blue-600 font-bold hover:underline">0778011090</a> (Dilini Karunarathna)
                  </p>

                  <div className="pt-6 pb-2">
                    <a
                      href="https://drive.google.com/drive/folders/1h7EFPqOPH9Oe6RkBIin7jtjbEN6YCiVY?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3 text-base font-semibold text-white bg-blue-600 border border-transparent rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
                    >
                      <ExternalLink className="w-5 h-5" />
                      View Documents & Details
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Donations List */}
            <div className="lg:w-1/2 w-full">
              {/* Goal Progress Bar */}
              <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-end mb-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Goal Progress</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      Rs {totalRaised.toLocaleString('en-LK', { maximumFractionDigits: 0 })}
                      <span className="text-lg text-gray-400 font-medium ml-2">/ Rs 4,500,000</span>
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{progressPercentage}%</p>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-blue-600 h-4 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                    Recent Donations
                  </h2>
                  <p className="text-gray-500 mt-1">
                    Thank you to our incredible supporters!
                  </p>
                </div>
                <span className="hidden sm:inline-block text-xs font-medium text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-200">
                  Scroll for more ↓
                </span>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="max-h-[700px] overflow-y-auto custom-scrollbar">
                  {donations.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                      No donations recorded yet. Check back soon!
                    </div>
                  ) : (
                    <ul className="divide-y divide-gray-100">
                      {donations.map((donation) => (
                        <li
                          key={donation.id}
                          className="p-6 sm:px-8 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">
                                {donation.name}
                              </h3>
                              {donation.message && (
                                <p className="mt-1 text-gray-600 italic">
                                  "{donation.message}"
                                </p>
                              )}
                              {donation.date && (
                                <p className="mt-2 text-sm text-gray-400">
                                  {donation.date}
                                </p>
                              )}
                            </div>
                            <div className="mt-4 sm:mt-0">
                              <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-50 text-green-700 font-bold text-lg ring-1 ring-inset ring-green-600/20">
                                {donation.amount}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function SetupGuide({
  errorType,
}: {
  errorType: 'MISSING_CREDENTIALS' | 'API_ERROR';
}) {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 pb-20">
      <div className="max-w-4xl mx-auto pt-16 px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">
            Next.js + Google Sheets Setup Guide
          </h1>
          <p className="text-lg text-gray-600">
            {errorType === 'MISSING_CREDENTIALS'
              ? 'Your application is ready, but it needs your Google Sheets credentials to fetch the data. Follow the guide below to set this up.'
              : 'There was an error connecting to the Google Sheets API. Double-check your credentials and ensure the sheet is shared with your Service Account.'}
          </p>
        </div>

        <div className="space-y-12">
          <Section
            icon={<Database className="w-6 h-6 text-blue-500" />}
            title="1. Google Sheets & Service Account Setup"
          >
            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>
                Go to the{' '}
                <a
                  href="https://console.cloud.google.com/"
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  Google Cloud Console
                </a>{' '}
                and create a new project.
              </li>
              <li>
                Navigate to <strong>APIs & Services &gt; Library</strong>.
                Search for <strong>"Google Sheets API"</strong> and click Enable.
              </li>
              <li>
                Go to <strong>APIs & Services &gt; Credentials</strong>. Click{' '}
                <strong>Create Credentials</strong> &gt;{' '}
                <strong>Service Account</strong>.
              </li>
              <li>
                Fill in the details and create the Service Account. Skip the
                optional IAM role setups.
              </li>
              <li>
                Once created, click on the Service Account email to manage it. Go
                to the <strong>Keys</strong> tab.
              </li>
              <li>
                Click <strong>Add Key</strong> &gt; <strong>Create new key</strong>{' '}
                &gt; <strong>JSON</strong>. A file will download to your computer.
              </li>
              <li>
                <strong>Crucial Step:</strong> Open the Google Sheet you want to
                use as your dashboard. Click the <strong>Share</strong> button in
                the top right.
              </li>
              <li>
                Paste the <code>client_email</code> address found in your
                downloaded JSON file into the share field. Give it{' '}
                <strong>Viewer</strong> access (or Editor if you plan to write
                data later) and click Send.
              </li>
              <li>
                Ensure your Sheet has headers in row 1: <code>Name</code>,{' '}
                <code>Amount</code>, <code>Date</code>, <code>Message</code>. Put
                your data starting in Row 2.
              </li>
            </ol>
          </Section>

          <Section
            icon={<Key className="w-6 h-6 text-emerald-500" />}
            title="2. Environment Variables"
          >
            <p className="mb-4 text-gray-700">
              Create a <code>.env.local</code> file in the root of your project
              (or add these to your Netlify settings later).
            </p>
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-x-auto">
              <pre>
                {`GOOGLE_CLIENT_EMAIL="your-service-account-email@project-id.iam.gserviceaccount.com"
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nYourLongPrivateKeyHere\\n-----END PRIVATE KEY-----\\n"
GOOGLE_SHEET_ID="your-long-sheet-id-from-the-url"`}
              </pre>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-100 bg-white rounded-2xl shadow-sm p-6 sm:p-8">
      <div className="flex items-center space-x-4 mb-6">
        <div className="p-3 bg-gray-50 rounded-xl">{icon}</div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      <div>{children}</div>
    </div>
  );
}

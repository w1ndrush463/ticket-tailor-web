import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, RefreshCw, Key, Server } from 'lucide-react';
import Button from '../components/common/Button';
import { testConnection } from '../lib/api';

export default function Settings() {
  const [status, setStatus] = useState(null); // { ok, error }
  const [loading, setLoading] = useState(true);

  const runTest = async () => {
    setLoading(true);
    const result = await testConnection();
    setStatus(result);
    setLoading(false);
  };

  useEffect(() => {
    runTest();
  }, []);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your Ticket Tailor API connection and app configuration.
        </p>
      </div>

      {/* API Connection card */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Server className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900">
            API Connection
          </h3>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-3 rounded-lg border p-4">
          {loading ? (
            <>
              <RefreshCw className="h-5 w-5 text-gray-400 animate-spin" />
              <span className="text-sm text-gray-500">
                Testing connection...
              </span>
            </>
          ) : status?.ok ? (
            <>
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium text-green-800">Connected</p>
                <p className="text-xs text-green-600">
                  Successfully connected to the Ticket Tailor API.
                </p>
              </div>
            </>
          ) : (
            <>
              <XCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm font-medium text-red-800">
                  Not connected
                </p>
                {status?.error && (
                  <p className="text-xs text-red-600 mt-0.5">
                    {status.error}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Test button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={runTest}
          loading={loading}
        >
          <RefreshCw className="h-4 w-4" />
          Test Connection
        </Button>
      </div>

      {/* Instructions card */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Key className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900">
            API Key Configuration
          </h3>
        </div>

        <div className="prose prose-sm max-w-none text-gray-600 space-y-3">
          <p>
            This app connects to the Ticket Tailor API using an API key. The key
            must be set as an environment variable on your hosting platform.
          </p>

          <div className="rounded-lg bg-gray-50 border border-gray-200 p-4 space-y-3">
            <h4 className="text-sm font-semibold text-gray-800">
              Setting up in Netlify
            </h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              <li>
                Go to your{' '}
                <a
                  href="https://app.netlify.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 underline"
                >
                  Netlify dashboard
                </a>
              </li>
              <li>
                Navigate to <strong>Site settings &rarr; Environment variables</strong>
              </li>
              <li>
                Add a new variable with the key{' '}
                <code className="rounded bg-gray-200 px-1.5 py-0.5 text-xs font-mono text-gray-800">
                  TICKET_TAILOR_API_KEY
                </code>
              </li>
              <li>
                Paste your Ticket Tailor API key as the value (found in your{' '}
                <a
                  href="https://www.tickettailor.com/app/settings/api"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 underline"
                >
                  Ticket Tailor account settings
                </a>
                )
              </li>
              <li>Redeploy your site for the change to take effect</li>
            </ol>
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
            <p className="text-sm text-amber-800">
              <strong>Important:</strong> Never commit your API key to source
              control. The serverless functions in this app read the key from the
              environment at runtime, keeping it secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

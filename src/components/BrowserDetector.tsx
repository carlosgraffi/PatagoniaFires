import React from 'react';
import { AlertCircle, ExternalLink } from 'lucide-react';

interface CustomAlertProps {
  title: string;
  description: React.ReactNode;
}

const CustomAlert: React.FC<CustomAlertProps> = ({ title, description }) => {
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white rounded-lg border border-gray-200 p-4 shadow-lg">
      <div className="flex gap-3">
        <AlertCircle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <div className="mt-2 text-gray-600">
            {description}
          </div>
        </div>
      </div>
    </div>
  );
};

const BrowserDetector = () => {
  const [isEmbeddedBrowser, setIsEmbeddedBrowser] = React.useState(false);
  const [isIOS, setIsIOS] = React.useState(false);

  React.useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isInstagramBrowser = userAgent.includes('instagram');
    const isFacebookBrowser = userAgent.includes('fban') || userAgent.includes('fbios');
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);

    setIsEmbeddedBrowser(isInstagramBrowser || isFacebookBrowser);
    setIsIOS(isIOSDevice);
  }, []);

  if (!isEmbeddedBrowser) return null;

  const openInExternalBrowser = () => {
    const currentUrl = window.location.href;
    const encodedUrl = encodeURIComponent(currentUrl);

    // Function to create a hidden link and click it
    const tryOpenUrl = (url: string) => {
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    if (isIOS) {
      // For iOS devices, try multiple approaches
      const chromeUrl = `googlechrome://${window.location.host}${window.location.pathname}`;
      const universalUrl = `https://${window.location.host}${window.location.pathname}`;

      // Try opening in Chrome first
      tryOpenUrl(chromeUrl);

      // Fallback to universal URL after a short delay
      setTimeout(() => {
        tryOpenUrl(universalUrl);
      }, 100);
    } else {
      // For Android devices
      const intentUrl = `intent://${window.location.host}${window.location.pathname}#Intent;scheme=https;package=com.android.chrome;end`;
      const fallbackUrl = currentUrl;

      tryOpenUrl(intentUrl);

      // Fallback to normal URL after a short delay
      setTimeout(() => {
        tryOpenUrl(fallbackUrl);
      }, 100);
    }
  };

  const openOptions = () => {
    // Create buttons for different browser options
    return (
      <div className="space-y-2">
        <button
          onClick={openInExternalBrowser}
          className="w-full inline-flex items-center justify-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition-colors"
        >
          Abrir en navegador
          <ExternalLink className="h-4 w-4" />
        </button>

        {isIOS && (
          <a
            href={`googlechrome://${window.location.host}${window.location.pathname}`}
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
          >
            Abrir en Chrome
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    );
  };

  return (
    <CustomAlert
      title="Abrir en navegador externo"
      description={
        <div>
          <p className="mb-3">Para una mejor experiencia, abrí esta página en tu navegador predeterminado.</p>
          {openOptions()}
        </div>
      }
    />
  );
};

export default BrowserDetector;
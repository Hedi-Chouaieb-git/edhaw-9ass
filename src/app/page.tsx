'use client';
import { useEffect, useState } from 'react';
import LocationPrompt from '../components/LocationPrompt';
import OutageButton from '../components/OutageButton';
import ReportChart from '../components/ReportChart';
import ReportTable from '../components/ReportTable';
import { Location, Report } from '../types/types';
import { ExclamationTriangleIcon, MapPinIcon, ClockIcon, ChartBarIcon, TableCellsIcon } from '@heroicons/react/24/outline';
import ThemeToggler from '../components/ThemeToggler';
export default function HomePage() {
  const [location, setLocation] = useState<Location | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [activeTab, setActiveTab] = useState<'chart' | 'table'>('chart');
  const [isLoading, setIsLoading] = useState(false);

  // Simulate loading existing reports (replace with actual API call)
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 800));
        // const response = await fetch('/api/reports');
        // const data = await response.json();
        // setReports(data);
      } catch (error) {
        console.error('Failed to load reports:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const submitReport = async (timeCategory: Report['timeCategory']) => {
    if (!location) return alert('Please set your location first');

    setIsLoading(true);
    try {
      const newReport: Report = {
        timestamp: new Date().toISOString(),
        timeCategory,
        location,
      };

      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      // await fetch('/api/reports', {
      //   method: 'POST',
      //   body: JSON.stringify(newReport),
      // });

      setReports(prev => [newReport, ...prev]);
    } catch (error) {
      console.error('Failed to submit report:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
            <ExclamationTriangleIcon className="h-6 w-6 text-red-500 mr-2" />
            Edhaw 9as
          </h1>
          <ThemeToggler />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Location Section */}
        <section className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center">
            <MapPinIcon className="h-5 w-5 mr-2 text-blue-500" />
            Your Location
          </h2>
          <LocationPrompt onLocationSet={setLocation} />
          {location && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-blue-800 dark:text-blue-200">
                Currently tracking outages for: <strong>{location.city}, {location.region}</strong> ({location.postCode})
              </p>
            </div>
          )}
        </section>

        {/* Report Section */}
        {location && (
          <section className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center">
              <ClockIcon className="h-5 w-5 mr-2 text-red-500" />
              Report Outage
            </h2>
            <OutageButton onSelect={submitReport}  />
            {isLoading && (
              <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                Submitting report...
              </div>
            )}
          </section>
        )}

        {/* Data Visualization Section */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('chart')}
                className={`flex items-center py-4 px-6 text-sm font-medium ${activeTab === 'chart' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <ChartBarIcon className="h-5 w-5 mr-2" />
                Visualization
              </button>
              <button
                onClick={() => setActiveTab('table')}
                className={`flex items-center py-4 px-6 text-sm font-medium ${activeTab === 'table' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <TableCellsIcon className="h-5 w-5 mr-2" />
                Detailed Reports
              </button>
            </nav>
          </div>

          <div className="p-6">
            {isLoading && reports.length === 0 ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : reports.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                  No outage reports available yet. Be the first to report!
                </p>
              </div>
            ) : (
              <>
                {activeTab === 'chart' && <ReportChart reports={reports} />}
                {activeTab === 'table' && <ReportTable reports={reports} />}
              </>
            )}
          </div>
        </section>

        {/* Stats Summary */}
        {reports.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Total Reports</h3>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">{reports.length}</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <h3 className="text-sm font-medium text-green-800 dark:text-green-200">Today's Reports</h3>
              <p className="text-2xl font-bold text-green-600 dark:text-green-300">
                {reports.filter(r => new Date(r.timestamp).toDateString() === new Date().toDateString()).length}
              </p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
              <h3 className="text-sm font-medium text-orange-800 dark:text-orange-200">Most Affected Area</h3>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-300">
                {reports.length > 0 ? reports[0].location.city : 'N/A'}
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-8">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Edhaw 9as - Outage Reporting System</p>
          <p className="mt-1">© {new Date().getFullYear()} All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
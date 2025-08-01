import { Report } from "@/types/types";
import { useMemo } from "react";
import { ClockIcon, MapPinIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import { useTheme } from "@/contexts/ThemeContext";

interface ReportTableProps {
  reports: Report[];
}

export default function ReportTable({ reports }: ReportTableProps) {
  const { darkMode } = useTheme();

  const filteredAndSortedReports = useMemo(() => {
    const now = new Date();
    return reports
      .filter(r => {
        const timestamp = new Date(r.timestamp);
        return now.getTime() - timestamp.getTime() <= 24 * 60 * 60 * 1000;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [reports]);

  if (filteredAndSortedReports.length === 0) {
    return (
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700 text-gray-200' : 'bg-blue-50 border-blue-200 text-blue-800'} border rounded-lg p-4 text-center`}>
        <p>No reports available for the last 24 hours</p>
      </div>
    );
  }

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-gray-100 border-gray-700' : 'bg-white text-gray-800 border-gray-200'} rounded-lg shadow-sm border overflow-hidden transition-colors duration-200`}>
      <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold flex items-center">
              <DocumentTextIcon className="h-5 w-5 mr-2" />
              Recent Reports by Location
            </h2>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
              Showing reports from the last 24 hours
            </p>
          </div>
          <span className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
            {filteredAndSortedReports.length} reports
          </span>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className={darkMode ? "bg-gray-800" : "bg-gray-50"}>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider flex items-center`}>
                <ClockIcon className="h-4 w-4 mr-1" />
                Time
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider flex items-center`}>
                <MapPinIcon className="h-4 w-4 mr-1" />
                Location
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                Post Code
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                Details
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
            {filteredAndSortedReports.map((report, idx) => (
              <tr 
                key={idx} 
                className={darkMode 
                  ? idx % 2 === 0 ? 'bg-gray-900 hover:bg-gray-800' : 'bg-gray-800 hover:bg-gray-700' 
                  : idx % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'
                }
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                    {new Date(report.timestamp).toLocaleString('en-GB', { 
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false,
                    })}
                  </div>
                  <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {new Date(report.timestamp).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                    {report.location.city}
                  </div>
                  <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {report.location.region}
                  </div>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                  {report.location.postCode}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className={`text-xs px-3 py-1 rounded-full transition-colors duration-200 ${
                    darkMode 
                      ? 'bg-gray-700 text-blue-400 hover:bg-gray-600 hover:text-blue-300' 
                      : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                  }`}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className={`px-6 py-3 border-t ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'} flex justify-between items-center`}>
        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Showing {filteredAndSortedReports.length} of {reports.length} total reports
        </p>
        <div className="flex space-x-2">
          <button className={`text-xs px-3 py-1 rounded ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            Export CSV
          </button>
          <button className={`text-xs px-3 py-1 rounded ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            Print
          </button>
        </div>
      </div>
    </div>
  );
}
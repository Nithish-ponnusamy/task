import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { mockAssets } from '../data/mockData';

export function AssignAsset() {
  const [formData, setFormData] = useState({
    assetId: '',
    employeeName: '',
    employeeId: '',
    assignDate: '',
    returnDate: '',
    remarks: ''
  });

  const availableAssets = mockAssets.filter(asset => asset.status === 'Available');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('New Assignment:', formData);
    alert('Asset assigned successfully!');
    
    // Reset form
    setFormData({
      assetId: '',
      employeeName: '',
      employeeId: '',
      assignDate: '',
      returnDate: '',
      remarks: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">Assign Asset</h1>
        <p className="text-gray-500 mt-1">Assign an asset to an employee</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Asset Dropdown */}
            <div className="md:col-span-2">
              <label htmlFor="assetId" className="block text-sm font-medium text-gray-700 mb-2">
                Select Asset *
              </label>
              <select
                id="assetId"
                name="assetId"
                required
                value={formData.assetId}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose an available asset</option>
                {availableAssets.map((asset) => (
                  <option key={asset.id} value={asset.id}>
                    {asset.id} - {asset.name} ({asset.type})
                  </option>
                ))}
              </select>
              {availableAssets.length === 0 && (
                <p className="mt-2 text-sm text-amber-600">No available assets at the moment</p>
              )}
            </div>

            {/* Employee Name */}
            <div>
              <label htmlFor="employeeName" className="block text-sm font-medium text-gray-700 mb-2">
                Employee Name *
              </label>
              <input
                type="text"
                id="employeeName"
                name="employeeName"
                required
                value={formData.employeeName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., John Smith"
              />
            </div>

            {/* Employee ID */}
            <div>
              <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID *
              </label>
              <input
                type="text"
                id="employeeId"
                name="employeeId"
                required
                value={formData.employeeId}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., EMP-101"
              />
            </div>

            {/* Assign Date */}
            <div>
              <label htmlFor="assignDate" className="block text-sm font-medium text-gray-700 mb-2">
                Assign Date *
              </label>
              <input
                type="date"
                id="assignDate"
                name="assignDate"
                required
                value={formData.assignDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Return Date */}
            <div>
              <label htmlFor="returnDate" className="block text-sm font-medium text-gray-700 mb-2">
                Expected Return Date
              </label>
              <input
                type="date"
                id="returnDate"
                name="returnDate"
                value={formData.returnDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Remarks */}
            <div className="md:col-span-2">
              <label htmlFor="remarks" className="block text-sm font-medium text-gray-700 mb-2">
                Remarks
              </label>
              <textarea
                id="remarks"
                name="remarks"
                rows={4}
                value={formData.remarks}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Any additional notes or comments..."
              />
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Assign Asset
            </button>
            <Link
              to="/"
              className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

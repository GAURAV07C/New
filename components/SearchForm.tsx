
import React, { useState } from 'react';
import { SearchParams } from '../types';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [params, setParams] = useState<SearchParams>({
    country: 'Germany',
    college: '',
    course: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.country.trim()) return;
    onSearch(params);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">Country <span className="text-red-500">*</span></label>
          <input
            type="text"
            placeholder="e.g. Germany, France, Italy"
            value={params.country}
            onChange={(e) => setParams({ ...params, country: e.target.value })}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">College (Optional)</label>
          <input
            type="text"
            placeholder="e.g. TU Munich"
            value={params.college}
            onChange={(e) => setParams({ ...params, college: e.target.value })}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">Course (Optional)</label>
          <input
            type="text"
            placeholder="e.g. Computer Science"
            value={params.course}
            onChange={(e) => setParams({ ...params, course: e.target.value })}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
          />
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className={`px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <i className="fas fa-spinner animate-spin"></i>
          ) : (
            <i className="fas fa-search"></i>
          )}
          Generate Course Data
        </button>
      </div>
    </form>
  );
};

export default SearchForm;

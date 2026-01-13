
import React, { useState, useCallback, useMemo } from 'react';
import { fetchCourseData } from './services/geminiService';
import { SearchParams, UniversityData } from './types';
import SearchForm from './components/SearchForm';
import CourseCard from './components/CourseCard';

const App: React.FC = () => {
  const [data, setData] = useState<UniversityData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [viewRaw, setViewRaw] = useState<boolean>(false);

  const handleSearch = useCallback(async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchCourseData(params);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to generate course data. Please check your inputs and try again.');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Calculate unique universities for the summary
  const uniqueUniversitiesCount = useMemo(() => {
    if (!data) return 0;
    const unis = new Set(data.courses.map(c => c.university).filter(Boolean));
    return unis.size || (data.university ? 1 : 0);
  }, [data]);

  return (
    <div className="min-h-screen pb-20">
      {/* Header Section */}
      <header className="bg-indigo-700 text-white pt-12 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <i className="fas fa-graduation-cap text-9xl"></i>
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <i className="fas fa-globe-europe text-xl"></i>
            </div>
            <h1 className="text-3xl font-black tracking-tight">EuroStudy AI Explorer</h1>
          </div>
          <p className="text-indigo-100 text-lg max-w-2xl font-medium">
            Explore comprehensive university catalogs across Europe. 
            Generate detailed lists of colleges and courses for any country in seconds.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 -mt-12">
        <SearchForm onSearch={handleSearch} isLoading={loading} />

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
            <h2 className="text-2xl font-bold text-slate-800">Compiling National Database...</h2>
            <p className="text-slate-500 mt-2">Gathering all major universities and their courses for you.</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl flex items-start gap-4 animate-in slide-in-from-top-4 duration-300">
            <i className="fas fa-exclamation-circle text-2xl mt-1"></i>
            <div>
              <h3 className="font-bold text-lg">Error Generating Data</h3>
              <p className="text-red-600/80">{error}</p>
              <button 
                onClick={() => setError(null)}
                className="mt-3 px-4 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-md text-sm font-bold transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Results State */}
        {data && !loading && (
          <div className="animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div>
                <h2 className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">National Catalog</h2>
                <h3 className="text-3xl font-bold text-slate-800">
                  {data.university ? data.university : `Higher Education in ${data.country}`}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-bold border border-slate-200">
                    <i className="fas fa-university mr-2"></i>{uniqueUniversitiesCount} Universities
                  </span>
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold border border-indigo-100">
                    <i className="fas fa-book mr-2"></i>{data.courses.length} Courses Found
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setViewRaw(!viewRaw)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all border ${viewRaw ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                >
                  <i className={`fas ${viewRaw ? 'fa-table' : 'fa-code'}`}></i>
                  {viewRaw ? 'Show Cards' : 'View JSON'}
                </button>
              </div>
            </div>

            {viewRaw ? (
              <div className="bg-slate-900 rounded-xl p-6 shadow-inner overflow-x-auto">
                <pre className="text-emerald-400 font-mono text-sm leading-relaxed">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.courses.map((course, idx) => (
                  <CourseCard 
                    key={`${course.university}-${course.name}-${idx}`} 
                    course={course} 
                    defaultUniversity={data.university} 
                  />
                ))}
              </div>
            )}
            
            <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-200 flex items-start gap-4">
              <i className="fas fa-info-circle text-blue-500 text-xl mt-1"></i>
              <div className="text-blue-800">
                <h4 className="font-bold">About this data</h4>
                <p className="text-sm opacity-90 leading-relaxed">
                  The information presented includes a wide selection of major educational institutions in <strong>{data.country}</strong>. 
                  This is a simulated dataset generated by AI to showcase potential study paths. Always check with individual university international offices for official application deadlines and tuition updates.
                </p>
              </div>
            </div>
          </div>
        )}

        {!data && !loading && !error && (
          <div className="text-center py-20 px-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
              <i className="fas fa-search-location text-3xl text-slate-300"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-700">Explore All Colleges & Courses</h3>
            <p className="text-slate-500 mt-2 max-w-sm mx-auto">
              Just enter a country and leave the other fields blank to see a comprehensive list of all major universities and their courses.
            </p>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 w-full bg-white border-t border-slate-200 py-3 px-6 flex justify-center z-50">
        <div className="text-slate-400 text-xs font-medium flex items-center gap-4">
          <span>AI-Powered Education Explorer</span>
          <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
          <span>Gemini 3 Flash</span>
        </div>
      </footer>
    </div>
  );
};

export default App;

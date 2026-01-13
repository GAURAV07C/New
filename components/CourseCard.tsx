
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  defaultUniversity?: string;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, defaultUniversity }) => {
  const universityName = course.university || defaultUniversity || "N/A University";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex-1">
        <div className="flex items-start justify-between mb-2">
          <span className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded uppercase tracking-wider">
            {course.level}
          </span>
          <span className="text-slate-400 text-xs font-medium">
            <i className="far fa-calendar-alt mr-1"></i> {course.intake}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-1 leading-tight">{course.name}</h3>
        <p className="text-slate-500 text-sm font-medium mb-4">
          <i className="fas fa-university mr-2"></i>{universityName}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-slate-400">Duration</span>
          <span className="text-sm font-semibold text-slate-700">{course.duration}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-slate-400">Annual Fees</span>
          <span className="text-sm font-semibold text-emerald-600">{course.fees}</span>
        </div>
      </div>
      
      <button className="mt-6 w-full py-2 bg-slate-50 text-slate-600 font-semibold rounded-lg hover:bg-slate-100 transition-colors text-sm border border-slate-200">
        View Details
      </button>
    </div>
  );
};

export default CourseCard;


export interface Course {
  name: string;
  level: string;
  fees: string;
  duration: string;
  intake: string;
  university?: string; // Optional if provided at top level
}

export interface UniversityData {
  university?: string;
  country: string;
  courses: Course[];
}

export interface SearchParams {
  country: string;
  college?: string;
  course?: string;
}

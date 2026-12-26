import axios from 'axios';

export const demo = process.env.REACT_APP_DEMO === 'true';

const samples = {
  'home/announcements': [
    {id: 1, title: 'Course preview', content: 'Open Courses to compare weekly schedules and credits.'},
    {id: 2, title: 'Directory tour', content: 'Search the sample student directory by name or filter by graduation status.'}
  ],
  students: [
    {id: 1, firstName: 'Alex', lastName: 'Example', email: 'alex@example.org', program: 'Computing', gpa: 3.6, status: 'active'},
    {id: 2, firstName: 'Sam', lastName: 'Sample', email: 'sam@example.org', program: 'Design', gpa: 3.8, status: 'graduated'}
  ],
  courses: [
    {id: 1, courseName: 'Web Development', courseCode: 'CS210', credits: 3, professor: 'A. Example', schedule: 'Monday 10 AM', capacity: 20},
    {id: 2, courseName: 'Interaction Design', courseCode: 'UX110', credits: 3, professor: 'J. Sample', schedule: 'Tuesday 2 PM', capacity: 25}
  ]
};

export function readDirectory(path) {
  if (demo) return Promise.resolve({ data: samples[path] });
  return axios.get((process.env.REACT_APP_API_URL || 'http://localhost:5000/api') + '/' + path);
}

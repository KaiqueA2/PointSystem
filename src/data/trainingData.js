import { api } from '../lib/api';

const unwrap = (promise) => promise.then((result) => result.data ?? result);

export const trainingData = {
  getCourse: (slug) => api(`/courses/${slug}`),
  getSlide: (courseId, slideNumber) => api(`/courses/${courseId}/slides/${slideNumber}`),
  getProgress: (studentId, courseId) => api(`/students/${studentId}/progress?courseId=${courseId}`),
  saveProgress: (studentId, slideId, studyGateCompleted) => api('/progress', { method: 'POST', body: JSON.stringify({ studentId, slideId, studyGateCompleted }) }),
  getAttempts: (studentId, quizId) => api(`/students/${studentId}/attempts?quizId=${quizId}`),
  submitQuiz: (quizId, answers, quizKey, submissionKey) => api(quizId ? `/quizzes/${quizId}/attempts` : `/quizzes/by-key/${encodeURIComponent(quizKey)}/attempts`, { method: 'POST', body: JSON.stringify({ answers, submissionKey }) }),
  issueCertificate: (courseId) => api(`/courses/${courseId}/certificate`, { method: 'POST' }),
  downloadCertificate: (certificateId) => api(`/certificates/${certificateId}/download`),
  getStudentDashboard: (studentId, courseId) => api(`/students/${studentId}/dashboard?courseId=${courseId}`),
  getProfessorDashboard: (professorId, courseId) => api(`/professors/${professorId}/dashboard?courseId=${courseId}`),
};

export function calculateTrainingPercent(progress, slideCount) {
  if (!slideCount) return 0;
  return Math.round((progress.filter((item) => item.study_gate_completed).length / slideCount) * 100);
}

export function calculateQuizAverage(attempts) {
  if (!attempts.length) return 0;
  return attempts.reduce((sum, attempt) => sum + Number(attempt.score), 0) / attempts.length;
}

const STORAGE_KEY = 'secure-her-workshop-progress';

function loadState() {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error('Failed to load workshop progress', error);
    return {};
  }
}

function saveState(state) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save workshop progress', error);
  }
}

export function getWorkshopProgress() {
  return loadState();
}

export function getCourseProgress(courseId) {
  const state = loadState();
  return state[courseId] || {
    currentLessonId: null,
    completedLessons: [],
    quizResults: {},
    completedAt: null,
    certificate: null,
  };
}

export function setCourseProgress(courseId, updates) {
  const state = loadState();
  state[courseId] = {
    ...getCourseProgress(courseId),
    ...updates,
  };
  saveState(state);
  return state[courseId];
}

export function setCurrentLesson(courseId, lessonId) {
  return setCourseProgress(courseId, { currentLessonId: lessonId });
}

export function setLessonCompleted(courseId, lessonId, completed = true) {
  const current = getCourseProgress(courseId);
  const completedLessons = new Set(current.completedLessons || []);
  if (completed) {
    completedLessons.add(lessonId);
  } else {
    completedLessons.delete(lessonId);
  }
  return setCourseProgress(courseId, {
    completedLessons: Array.from(completedLessons),
  });
}

export function setQuizResult(courseId, lessonId, quizResult) {
  const current = getCourseProgress(courseId);
  const quizResults = {
    ...current.quizResults,
    [lessonId]: quizResult,
  };
  return setCourseProgress(courseId, { quizResults });
}

export function markCourseComplete(courseId, certificate) {
  return setCourseProgress(courseId, {
    completedAt: new Date().toISOString(),
    certificate,
  });
}

export function setCertificateId(courseId, certificate) {
  return setCourseProgress(courseId, { certificate });
}

export function getCertificateById(certificateId) {
  const state = loadState();
  const courses = Object.entries(state);
  for (const [courseId, progress] of courses) {
    if (progress.certificate?.id === certificateId) {
      return { courseId, progress };
    }
  }
  return null;
}

export function calculateProgress(courseId, totalLessons) {
  const progress = getCourseProgress(courseId);
  if (!totalLessons || totalLessons === 0) {
    return 0;
  }

  return Math.min(100, Math.round(((progress.completedLessons || []).length / totalLessons) * 100));
}

export function getCompletedLessonCount(courseId) {
  const progress = getCourseProgress(courseId);
  return (progress.completedLessons || []).length;
}

export function createCertificateId(courseId) {
  return `SH-${courseId}-${Date.now()}`;
}

export function resetCourseProgress(courseId) {
  const state = loadState();
  delete state[courseId];
  saveState(state);
}

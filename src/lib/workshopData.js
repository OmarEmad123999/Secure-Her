import { COURSE_CATEGORIES as BASE_CATEGORIES, COURSES as BASE_COURSES } from './coursesData';
import { ADDITIONAL_COURSES } from './coursesDataPart2';

export const COURSE_CATEGORIES = [...BASE_CATEGORIES];

export const COURSES = [...BASE_COURSES, ...ADDITIONAL_COURSES];

const courseBySlug = new Map(COURSES.map((course) => [course.slug, course]));
const categoryBySlug = new Map(COURSE_CATEGORIES.map((category) => [category.slug, category]));

export function getCourseBySlug(slug) {
  return courseBySlug.get(slug);
}

export function getCategoryBySlug(slug) {
  return categoryBySlug.get(slug);
}

export function getCoursesByCategory(categorySlug) {
  if (!categorySlug) {
    return COURSES;
  }

  if (categorySlug === 'digital-confidence') {
    return COURSES.filter((course) => [
      'digital-safety',
      'social-media-safety',
      'online-privacy',
      'password-security',
      'cyberbullying',
      'scams-phishing',
    ].includes(course.category));
  }

  if (categorySlug === 'personal-data-protection') {
    return COURSES.filter((course) => [
      'online-privacy',
      'password-security',
      'scams-phishing',
      'digital-safety',
    ].includes(course.category));
  }

  return COURSES.filter((course) => course.category === categorySlug);
}

export function getCourseLessons(course) {
  return course?.modules?.flatMap((module) =>
    module.lessons.map((lesson) => ({
      ...lesson,
      moduleId: module.id,
      moduleTitle: module.title,
    })) || []
  ) || [];
}

export function findLesson(course, lessonId) {
  if (!course?.modules) {
    return null;
  }

  for (const module of course.modules) {
    const lesson = module.lessons.find((item) => item.id === lessonId);
    if (lesson) {
      return { module, lesson };
    }
  }

  return null;
}

export function getFirstLesson(course) {
  const lessons = getCourseLessons(course);
  return lessons[0] || null;
}

export function getLessonPosition(course, lessonId) {
  const lessons = getCourseLessons(course);
  return lessons.findIndex((lesson) => lesson.id === lessonId);
}

export function getNextLesson(course, lessonId) {
  const lessons = getCourseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  return index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;
}

export function getPreviousLesson(course, lessonId) {
  const lessons = getCourseLessons(course);
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  return index > 0 ? lessons[index - 1] : null;
}

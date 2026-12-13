import records from './data/lessons.json';

type Answer = { text: string; feedback: string; correct?: boolean };
type Question = { prompt: string; language: string; answers: Answer[] };

export type Lesson = {
  id: string;
  version: number;
  courseId: string;
  moduleId: string;
  order: number;
  slug: string;
  title: string;
  subtitle: string;
  topic: string;
  scene: string;
  dialogue: { speaker: string; cs: string; uk: string }[];
  questions: Question[];
  task: string;
  label: string;
  starter: string;
  sample: string;
  check: string;
  phrase: string;
  translation: string;
};

export function prepareLessons(data: Lesson[]): Lesson[] {
  if (!data.length) throw new Error('Empty course');
  for (const key of ['id', 'slug', 'order'] as const) {
    if (new Set(data.map((lesson) => lesson[key])).size !== data.length)
      throw new Error('Duplicate lesson ' + key);
  }
  for (const lesson of data) {
    if (
      !lesson.id.trim() ||
      !/^[a-z0-9-]+$/.test(lesson.slug) ||
      !lesson.courseId.trim() ||
      !lesson.moduleId.trim() ||
      !Number.isSafeInteger(lesson.version) ||
      lesson.version < 1 ||
      !Number.isSafeInteger(lesson.order) ||
      lesson.order < 1 ||
      lesson.questions.length !== 2 ||
      lesson.questions.some(
        ({ answers }) =>
          answers.filter((a) => a.correct).length !== 1 ||
          answers.some((a) => !a.feedback.trim())
      )
    )
      throw new Error('Invalid lesson ' + lesson.id);
  }
  return [...data].sort((a, b) => a.order - b.order);
}

export const lessons = prepareLessons(records);
export const lessonPath = '/uroky/' + lessons[0].slug;

import { cache } from 'react';
import records from './data/lessons.json';

type Answer = { text: string; feedback: string; correct?: boolean };
type Question = { prompt: string; language: string; answers: Answer[] };

export type Lesson = {
  audio?: string;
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
  if (!Array.isArray(data)) throw new Error('Invalid catalog');
  for (const key of ['id', 'slug', 'order'] as const) {
    if (new Set(data.map((lesson) => lesson[key])).size !== data.length)
      throw new Error('Duplicate lesson ' + key);
  }
  for (const lesson of data) {
    if (
      !lesson.id.trim() ||
      [
        lesson.title,
        lesson.subtitle,
        lesson.topic,
        lesson.scene,
        lesson.task,
        lesson.label,
        lesson.starter,
        lesson.sample,
        lesson.check,
        lesson.phrase,
        lesson.translation,
      ].some((v) => !v.trim()) ||
      !lesson.dialogue.length ||
      lesson.dialogue.some(
        (line) => !line.cs.trim() || !line.uk.trim() || !line.speaker.trim()
      ) ||
      (lesson.audio !== undefined &&
        !/^(?:\/audio\/[a-z0-9-]+\.mp3|https:\/\/[\w.-]+\/\S+)$/.test(
          lesson.audio
        )) ||
      !/^[a-z0-9-]+$/.test(lesson.slug) ||
      !lesson.courseId.trim() ||
      !lesson.moduleId.trim() ||
      !Number.isSafeInteger(lesson.version) ||
      lesson.version < 1 ||
      !Number.isSafeInteger(lesson.order) ||
      lesson.order < 1 ||
      lesson.questions.length !== 2 ||
      lesson.questions.some(
        ({ answers, prompt, language }) =>
          !prompt.trim() ||
          !['cs', 'uk'].includes(language) ||
          answers.length < 2 ||
          answers.filter((a) => a.correct).length !== 1 ||
          answers.some(
            (a) =>
              !a.feedback.trim() ||
              !a.text.trim() ||
              (a.correct !== undefined && typeof a.correct !== 'boolean')
          )
      )
    )
      throw new Error('Invalid lesson ' + lesson.id);
  }
  return [...data].sort((a, b) => a.order - b.order);
}

export const getLessons = cache(async (): Promise<Lesson[]> => {
  const url = process.env.EDUWAY_LESSONS_URL;
  if (!url) return prepareLessons(records);
  const response = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('Catalog unavailable');
  return prepareLessons(await response.json());
});

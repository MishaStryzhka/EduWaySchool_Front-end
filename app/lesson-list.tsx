import Link from 'next/link';
import { getLessons } from './course';

export default async function LessonList({
  heading: Heading = 'h3',
}: {
  heading?: 'h2' | 'h3';
}) {
  const lessons = await getLessons();
  if (!lessons.length) return <p>Поки що немає опублікованих уроків.</p>;
  return (
    <ol className="lesson-list">
      {lessons.map((lesson, index) => (
        <li key={lesson.id}>
          <Link href={'/uroky/' + lesson.slug} className="lesson-card">
            <span className="lesson-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="card-copy">
              <span className="meta">{lesson.topic}</span>
              <Heading>{lesson.title}</Heading>
              <p lang="cs">{lesson.subtitle}</p>
            </div>
            <span className="card-go" aria-hidden="true">
              ↗
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

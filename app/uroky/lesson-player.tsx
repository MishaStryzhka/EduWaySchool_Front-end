'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Lesson } from '../course';

import { readProgress, saveProgress, type Step } from '../progress';
const stepNames = ['Слухання', 'Відповідь', 'Практика'];

export default function LessonPlayer({
  lesson,
  next,
}: {
  lesson: Lesson;
  next?: Pick<Lesson, 'slug' | 'title'>;
}) {
  const { dialogue, questions } = lesson;
  const progress = useRef<ReturnType<typeof readProgress>>(null);
  const [step, setStep] = useState<Step>(0);
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [reply, setReply] = useState('');
  const [showSample, setShowSample] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);

  useEffect(() => {
    progress.current = readProgress(lesson);
    setStep(progress.current?.step ?? 0);
    setReady(true);
  }, [lesson]);

  useEffect(() => {
    if (shouldFocus.current) heading.current?.focus();
  }, [step]);

  function go(next: Step) {
    shouldFocus.current = true;
    setChoice(null);
    setChecked(false);
    setShowSample(false);
    setReply('');
    setStep(next);
    progress.current = saveProgress(lesson, next, progress.current);
  }

  const q = step < 2 ? questions[step] : null;
  const answer = choice === null ? undefined : q?.answers[choice];
  const correct = checked && !!answer?.correct;

  return (
    <div className="workbook" aria-busy={!ready}>
      {step < 3 && (
        <div className="progress">
          <span>
            Крок {step + 1} із 3 · {stepNames[step]}
          </span>
          <div aria-hidden="true">
            {stepNames.map((name, i) => (
              <i key={name} className={i <= step ? 'on' : ''} />
            ))}
          </div>
        </div>
      )}
      {step === 0 && (
        <>
          <h2 ref={heading} tabIndex={-1}>
            Послухай розмову
          </h2>
          <p>{lesson.scene}</p>
          <audio
            controls
            preload="metadata"
            aria-label={`Діалог чеською · ${lesson.title}`}
            src={lesson.audio ?? `/audio/${lesson.slug}.mp3`}
          />
          <details className="transcript">
            <summary>Текст діалогу та переклад</summary>
            {dialogue.map((line) => (
              <div key={line.cs}>
                <small>{line.speaker}</small>
                <p lang="cs">{line.cs}</p>
                <p>{line.uk}</p>
              </div>
            ))}
          </details>
        </>
      )}
      {step === 1 && (
        <h2 ref={heading} tabIndex={-1}>
          Продовж розмову
        </h2>
      )}
      {q && (
        <div className="practice">
          <fieldset>
            <legend>{q.prompt}</legend>
            {q.answers.map((option, i) => (
              <label
                className={'answer' + (choice === i ? ' selected' : '')}
                key={option.text}
              >
                <input
                  type="radio"
                  name="answer"
                  checked={choice === i}
                  onChange={() => {
                    setChoice(i);
                    setChecked(false);
                  }}
                />
                <span lang={q.language}>{option.text}</span>
              </label>
            ))}
          </fieldset>
          <div aria-live="polite">
            {checked && answer && (
              <p className={'feedback ' + (correct ? 'success' : 'retry')}>
                {answer.feedback}
              </p>
            )}
          </div>
          {correct ? (
            <button className="action" onClick={() => go(step === 0 ? 1 : 2)}>
              Далі <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button
              className="action"
              disabled={choice === null || !ready || checked}
              onClick={() => {
                progress.current = saveProgress(
                  lesson,
                  step,
                  progress.current,
                  true
                );
                setChecked(true);
              }}
            >
              Перевірити
            </button>
          )}
        </div>
      )}
      {step === 2 && (
        <>
          <h2 ref={heading} tabIndex={-1}>
            Твоя репліка
          </h2>
          <p>{lesson.task}</p>
          <label className="reply-label" htmlFor="reply">
            {lesson.label}
          </label>
          <textarea
            id="reply"
            lang="cs"
            value={reply}
            onChange={(e) => {
              setReply(e.target.value);
              setShowSample(false);
            }}
            placeholder={lesson.starter}
            rows={3}
            maxLength={800}
          />
          {showSample ? (
            <div className="sample">
              <strong>Зразок для самоперевірки</strong>
              <p lang="cs">{lesson.sample}</p>
              <p>{lesson.check}</p>
              <button className="action" onClick={() => go(3)}>
                Завершити урок <span aria-hidden="true">✓</span>
              </button>
            </div>
          ) : (
            <button
              className="action"
              disabled={!reply.trim()}
              onClick={() => setShowSample(true)}
            >
              Звірити зі зразком
            </button>
          )}
        </>
      )}
      {step === 3 && (
        <div className="completion">
          <span className="checkmark" aria-hidden="true">
            ✓
          </span>
          <h2 ref={heading} tabIndex={-1}>
            Урок завершено!
          </h2>
          <p>Фраза, яку можна взяти з собою</p>
          <blockquote lang="cs">{lesson.phrase}</blockquote>
          <p>{lesson.translation}</p>
          <div className="completion-actions">
            <Link
              className="action"
              href={next ? '/uroky/' + next.slug : '/uroky'}
            >
              {next ? 'Далі · ' + next.title : 'До всіх уроків'}{' '}
              <span aria-hidden="true">→</span>
            </Link>
            <button className="back-step" onClick={() => go(0)}>
              Пройти ще раз
            </button>
          </div>
        </div>
      )}
      {(step === 1 || step === 2) && (
        <button className="back-step" onClick={() => go(step === 1 ? 0 : 1)}>
          ← Попередній крок
        </button>
      )}
    </div>
  );
}

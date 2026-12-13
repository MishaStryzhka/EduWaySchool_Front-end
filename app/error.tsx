'use client';
export default function CatalogError({ reset }: { reset: () => void }) {
  return (
    <main className="site-width course-page" id="main">
      <h1>Не вдалося завантажити уроки</h1>
      <p className="course-lead">Перевір з’єднання та спробуй ще раз.</p>
      <button className="action" onClick={reset}>
        Спробувати ще раз
      </button>
    </main>
  );
}

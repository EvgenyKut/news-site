import Link from "next/link";

export default function NotFound() {
  return (
    <div className="article">
      <h1>Страница не найдена</h1>
      <p className="lead">Возможно, статью перенесли или в адресе ошибка.</p>
      <Link className="btn" href="/">На главную</Link>
    </div>
  );
}

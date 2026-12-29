/** Short author box at the end of every post (Neil, 2026-12-28). `shared` = someone else wrote the post. */
export default function ArticleAuthor({ shared = false }: { shared?: boolean }) {
  return (
    <aside className="ast-author" aria-label={shared ? 'Shared by' : 'About the author'}>
      <img src="/images/authors/neil-crawford.jpg" alt="Neil Crawford smiling" width={76} height={76} loading="lazy" decoding="async" />
      <p>
        <b>{shared ? 'Shared by ' : ''}Neil Crawford</b>
        Soccer dad and founder of Anytime Soccer Training. He never played, so he built an easy way to train your child at home.
      </p>
    </aside>
  );
}

export default function ArticleCard({ article }) {
  return (
    <div className="card">
      <h3>{article.title}</h3>

      <span className={article.is_updated ? "badge updated" : "badge original"}>
        {article.is_updated ? "Updated Article" : "Original Article"}
      </span>

      <p className="content">
        {article.content.slice(0, 200)}...
      </p>

      {article.source_url && (
        <p className="source">
          <strong>Sources:</strong> {article.source_url}
        </p>
      )}
    </div>
  );
}

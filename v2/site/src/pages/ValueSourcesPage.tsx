import { valueSources, valueSourcesRetrieved } from '../valueSources'

export default function ValueSourcesPage() {
  return (
    <article className="bp-article">
      <header>
        <h1>Sources for comparable service pricing</h1>
        <p className="bp-lead">
          Published US provider pricing we used when describing how comparable assessment, roadmap,
          delivery, and support services are often priced when bought separately. Retrieved{' '}
          {valueSourcesRetrieved}.
        </p>
      </header>
      <ul className="bp-source-list">
        {valueSources.map((source) => (
          <li key={source.url} className="bp-source-list__item">
            <h2 className="bp-source-list__title">
              <a href={source.url} rel="noopener noreferrer">
                {source.title}
              </a>
            </h2>
            <p className="bp-source-list__range">
              <strong>Published range:</strong> {source.range}
            </p>
          </li>
        ))}
      </ul>
      <p>
        <a href="/quarterly-initiative">Back to the Quarterly Initiative</a>
      </p>
    </article>
  )
}
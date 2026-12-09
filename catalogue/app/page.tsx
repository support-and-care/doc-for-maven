import { getPlugins } from "@/lib/plugins";

// Placeholder page. Replace with the catalogue design.
export default function Home() {
  const plugins = getPlugins();

  return (
    <main>
      <h1>Maven plugins</h1>
      <p>
        Placeholder for the catalogue front end. Data comes from <code>data/plugins/*.yaml</code>.
      </p>
      <ul>
        {plugins.map((plugin) => (
          <li key={plugin.name} className="plugin">
            <a href={plugin.docs} className="plugin-name">
              {plugin.name}
            </a>{" "}
            <small className="muted">
              v{plugin.version} · {plugin.maintainer}
            </small>
            <div>{plugin.summary}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}

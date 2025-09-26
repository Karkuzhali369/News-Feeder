import { useState, useEffect } from 'react';

function App() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => setNews(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>News Feed</h1>
      {news.length === 0 ? (
        <p>Loading news...</p>
      ) : (
        <ul>
          {news.map(item => (
            <li key={item.id} style={{ marginBottom: "20px" }}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

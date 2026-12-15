import {useState, useEffect} from 'react';

const Projects = () => {
  const [fileContent, setFileContent] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/text')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => setFileContent(data.text))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Text File Contents:</h2>
      {/* <pre> preserves line breaks and spacing from the .txt file */}
      <pre>{fileContent || 'Loading...'}</pre>
    </div>
  );
}

export default Projects;

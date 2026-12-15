import { useEffect, useState } from "react";

const ListMaker = () => {
    const [lines, setLines] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('http://localhost:5000/api/text').then((res) => {
            if(!res.ok) throw new Error('Server returned ' + res.status);
            return res.json();
        }).then((data) => setLines(data.lines)).catch((err) => setError(err.message));
    }, []);

    if (error) return <p>Could not load the list: {error}</p>
  return (
    <div>
      <ul>
        {lines.map((line, index) => (
            <li key={index}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

export default ListMaker

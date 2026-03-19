import React, { useEffect, useState } from "react";


function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=react")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data.docs.slice(0, 10)); // get top 10 results
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching book data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading books...</p>;

  return (
    <div className="mt-4">
      <h2>Top Books on React</h2>
      
      <table border="1" cellPadding="10" style={{width: "100%", borderCollapse: "collapse"}}>
        <tr style={{fontWeight:"bold",border:'2px solid brown'}}><td>Book title</td>
            <td>Author</td>
            <td>Year of Publication</td>
        </tr>
        {books.map((book, index) => (
          <tr key={index} style={{border:'2px solid brown'}}>
            <td>{book.title}</td>
            <td>by {book.author_name?.join(", ") || "Unknown"}</td>
            <td>{book.first_publish_year || "N/A"}</td>
            
          </tr>
        ))
    }
      </table>
    </div>
  );
}

export default Books;
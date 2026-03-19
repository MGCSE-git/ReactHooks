import { useState, useEffect } from "react";

const Picture = ({ id }) => {
  const [character, setCharacter] = useState(null);
  const [request, setRequest] = useState(`pending`);

  useEffect(() => {
    const getApiResults = (characterId) => {
    fetch(`https://rickandmortyapi.com/api/character/${characterId}`)
        .then((response) => response.json())
        .then((data) => {
        setCharacter(data);
        setRequest(`completed`);
        });
    };

    getApiResults(id);
  }, [id]);

  let content = ``;

  if (request === `completed`) {
    content = (
    <>
        <img src={character.image} alt={character.name} />
        <h2>{character.name}</h2>
    </>
    );
  }

  return content;
};

export default Picture;

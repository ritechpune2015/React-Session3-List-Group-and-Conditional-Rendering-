export function TechList() {
  let techlist = ["C#", "React", "Angular", "Vue", "Next"];
  //let message = techlist.length == 0 ? <h1>No Technology Found </h1> : null;

  let message = techlist.length == 0 && <h1>No Technology Found </h1>;

  /*if (techlist.length > 0) {
    return (
      <>
        <h1> Tech List </h1>
        {techlist.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </>
    );
  } else {
    return <h1> No Technology Found</h1>;
  }*/

  // another arrangement
  /*
  if (techlist.length == 0) return <h1> No Technology Found</h1>;

  return (
    <>
      <h1> Tech List </h1>
      {techlist.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </>
  ); */

  //Arrangmeent using ternary operator

  return (
    <>
      <h1> Tech List </h1>
      {message}

      {techlist.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </>
  );
}

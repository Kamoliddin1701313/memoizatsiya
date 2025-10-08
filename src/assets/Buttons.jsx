import React from "react";

function Buttons({ name }) {
  console.log(name, "ssss");

  return (
    <div>
      <h1>{name.name}</h1>
      <h1>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nostrum
        neque tenetur. Praesentium modi dolorum, odio possimus libero numquam
        ipsa.
      </h1>
    </div>
  );
}

export default React.memo(Buttons);

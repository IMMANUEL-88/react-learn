import React from "react";

export const Card = ({img="https://i.pinimg.com/736x/1c/e6/ae/1ce6ae9bc84200dcc37842657f7b3598.jpg", gameName = "John Doe", company = "Unity", rank = "No. 4", year = "2025"}) => {
  return (
    <div>
    <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
      <div>
        <img
          className="size-48 shadow-xl rounded-md" alt="" src={img}
        />
      </div>
      <div className="flex flex-col space-y-2 items-center md:items-start">
        <span className="text-2xl font-medium">{gameName}</span>
        <span className="font-medium text-sky-500">{company}</span>
        <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
          <span>{rank}</span> 
          <span>·</span> 
          <span>{year}</span>
        </span>
      </div>
    </div>
    </div>
  );
};

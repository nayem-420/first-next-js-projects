import Title from "@/components/Title";
import React from "react";

const TutorialPages = async ({ params }) => {
    //   const { technology, topics, pages, subject } = await params;
    const { slug } = await params;
  const [technology, topics, pages, subject] = slug;
  return (
    <div>
      <Title>{technology} tutorials</Title>
      <h2 className="text-2xl">{topics}</h2>
      <p>{pages}</p>
      <h4>{subject}</h4>
      this is tutorials page
    </div>
  );
};

export default TutorialPages;

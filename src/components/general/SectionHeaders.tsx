import React from "react";

const SectionHeaders = ({ text }: { text: string }) => {
  return (
    <>
      <h2 className="bg-linear-to-r from-white to-white/60 bg-clip-text text-transparent font-extrabold text-center md:text-4xl text-3xl lg:text-6xl mb-16 mt-28 capitalize">
        {text}
      </h2>
    </>
  );
};

export default SectionHeaders;

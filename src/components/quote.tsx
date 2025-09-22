const Quote = ({ text, quote }: { text: string; quote?: string }) => {
  return (
    <div className="grid w-full grid-col-8 max-w-none bg-info text-base-100 p-10">
      <div className="text-6xl">
        <i className="icon-quote"></i>
      </div>
      <div className="col-span-7 text-xl italic md:text-2xl ">
        <h2 className="m-0 text-base-100">{text}</h2>
        {quote && (
          <p className="italic text-base-100 text-xl md:text-3xl">- {quote}</p>
        )}
      </div>
    </div>
  );
};

export default Quote;

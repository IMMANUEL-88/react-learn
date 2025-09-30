const QuoteBox1 = (props) => {
  const { quote } = props;
  return (
    <div className="flex flex-col m-4 w-96">
      <div className="bg-cyan-700 text-slate-300 px-10 py-8 rounded-t-lg">
        {quote.text}
      </div>
      <div className="flex flex-col rounded-b-lg items-center border-2 border-slate-200 bg-slate-200 px-10 py-4">
        <div className="text-cyan-700 text-xl">{quote.author}</div>
        <div className="text-slate-600">{quote.bio}</div>
      </div>
    </div>
  );
};

export default QuoteBox1;

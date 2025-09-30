const QuoteBox2 = (props) => {
  const { quote } = props;
  return (
    <div className="flex m-4">
      <div className="bg-blue-700 px-4 py-6 w-64 rounded-l-lg">
        <div className="text-slate-200 text-3xl mb-4">{quote.author}</div>
        <div className="text-blue-300">{quote.bio}</div>
      </div>
      <div className="text-stone-600 text-xl w-80 border border-stone-400 p-12 rounded-r-full">
        {quote.text}
      </div>
    </div>
  );
};

export default QuoteBox2;

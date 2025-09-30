const QuoteBox3 = (props) => {
  const { quote } = props;
  return (
    <div className="flex flex-col m-4">
      <div className="text-white text-xl bg-red-400 p-8 rounded-t-lg rounded-br-lg">
        {quote.text}
      </div>
      <div className="flex flex-col w-72 bg-red-100 p-4 border border-red-500 rounded-b-lg">
        <div className="text-xl text-red-600">{quote.author}</div>
        <div className="text-lg text-red-400">{quote.bio}</div>
      </div>
    </div>
  );
};

export default QuoteBox3;

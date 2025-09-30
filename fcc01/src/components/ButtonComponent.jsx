const ButtonComponent = (props) => {
  const { children, large } = props;

  const largeStyle = large ? "text-3xl rounded-full" : "text-base rounded-lg";

  return (
    <button
      className={`text-fuchsia-700 bg-fuchsia-200 border-2 border-fuchsia-700 px-10 py-2 m-4 ${largeStyle}`}
    >
      {children}
    </button>
  );
};

export default ButtonComponent;

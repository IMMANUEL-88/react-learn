import "./App.css";
import MyComponent from "./components/MyComponent";
import Tailwind from "./components/Tailwind";
import MarginPadding from "./components/MarginPadding";
import BooleanTailwind from "./components/BooleanTailwind";
import ButtonComponent from "./components/ButtonComponent";
import Cat from "./components/Cat";
import Box1 from "./components/Box1";
import Box2 from "./components/Box2";
import Box3 from "./components/Box3";
import Box4 from "./components/Box4";
import QuoteBox1 from "./components/QuoteBox1";
import QuoteBox2 from "./components/QuoteBox2";
import QuoteBox3 from "./components/QuoteBox3";
import Header from "./components/FoogleSearch/Header";
import Body from "./components/FoogleSearch/Body";
import Footer from "./components/FoogleSearch/Footer";
import EventHandle from "./components/eventHandle/EventHandle";
import Widget1 from "./components/conditionalRendering/Widget1";
import Widget3 from "./components/conditionalRendering/Widget3";
import Widget2 from "./components/conditionalRendering/Widget2";
import Counter from "./components/counter/Counter";
import Switch from "./components/switch/Switch";
import Carousel from "./components/carousel/Carousel";

const quote1 = {
  text: "One of my most productive days was throwing away 1000 lines of code.",
  author: "Ken Thompson",
  bio: "Designer of Unix Operating System",
};

const quote2 = {
  text: "A ship in port is safe, but that's not what ships are built for.",
  author: "Admiral Grace Hopper",
  bio: "Inventor of Programming Compilers",
};

const quote3 = {
  text: "If you optimize everything, you will always be unhappy.",
  author: "Donald Knuth",
  bio: "Pioneer of Algorithm Analysis",
};



const App = () => {
  return (
    <>
      {/* <MyComponent bgColor="Yellow" height={90}>
        This is from APP1
      </MyComponent>
      <MyComponent bgColor="Lavender" height={40}>
        This is from APP2
      </MyComponent>
      <Tailwind></Tailwind>
      <MarginPadding></MarginPadding>
      <BooleanTailwind></BooleanTailwind> */}
      {/*If large not passed then it considers that as false*/}
      {/* <ButtonComponent>Click Me</ButtonComponent> */}
      {/*If large passed it consider it true. Dont have to explicitly state large={true}*/}
      {/* <ButtonComponent large>Submit</ButtonComponent>  */}
      {/* <div>
        <div className="flex justify-center h-64 p-4 m-4 border-2 border-blue-400">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="flex justify-between h-64 p-4 m-4 border-2 border-red-400">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="flex justify-center items-center h-64 p-4 m-4 border-2 border-green-400">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="flex justify-around items-end h-64 p-4 m-4 border-2 border-purple-400">
          <Cat />
          <Cat />
          <Cat />
        </div>
        <div className="flex justify-between items-center h-64 p-4 m-4 border-2 border-orange-400">
          <Cat />
          <Cat />
          <Cat />
        </div>
      </div> */}
      {/* <Box1 />
      <Box2 />
      <Box3 />
      <Box4 /> */}
      {/* <div className="flex flex-col items-center">
        <QuoteBox1 quote={quote1} />
        <QuoteBox2 quote={quote2} />
        <QuoteBox3 quote={quote3} />
      </div> */}
      {/* <div className="flex flex-col h-screen justify-between">
        <Header/>
        <Body/>
        <Footer/>
      </div> */}
      {/* <EventHandle/> */}
      {/* <div className="flex flex-col items-center h-screen justify-center">
        <Widget1 />
        <Widget2 />
        <Widget3 />
      </div> */}
      {/* <div className="flex h-screen justify-center items-center">
        <Counter />
      </div> */}
      <Carousel />
    </>
  );
};

export default App;

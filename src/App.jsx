import "./App.css";
import InformationCard from "./components/InformationCard";
import headerImg from "./assets/images/image-header-mobile.jpg";
import headerImgDesktop from "./assets/images/image-header-desktop.jpg";

function App() {
  return (
    <main className="min-h-screen bg-navy-950 px-6 py-22 md:py-23 md:px-25.5 flex justify-center items-center">
      <div className="flex flex-col w-full lg:flex-row-reverse lg:max-w-282 rounded-lg overflow-hidden">
        <div className="bg-purple-500 lg:w-1/2">
          <picture>
            <source media="(width >= 1440px)" srcSet={headerImgDesktop}/>
            <img
              src={headerImg}
              alt=""
              className="mix-blend-multiply opacity-70 w-full h-auto lg:h-full object-cover"
            />
          </picture>
        </div>
        <InformationCard />
      </div>
    </main>
  );
}

export default App;

// bg-navy-950 px-6 py-22 min-h-screen md:py-23 md:px-25.5 flex flex-col lg:flex-row-reverse lg:max-h-[50%]

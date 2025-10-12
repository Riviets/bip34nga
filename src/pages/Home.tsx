import Footer from "../components/features/footer/Footer";
import Header from "../components/features/header/Header";

const HomePage = () => {
  return (
    <div className="bg-zinc-700 flex flex-col min-h-screen">
      <Header />
      <div className="flex-1"></div>
      <Footer />
    </div>
  );
};

export default HomePage;

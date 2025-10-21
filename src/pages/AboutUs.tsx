import PageWrapper from "../components/PageWrapper";
import { Dice5, Users, Star } from "lucide-react";

const AboutUsPage = () => {
  return (
    <PageWrapper>
      <main className="text-white py-16 px-4">
        <div className="max-w-[900px] mx-auto space-y-12">
          <section className="text-center space-y-4">
            <h1 className="text-4xl font-bold">About Us</h1>
            <p className="text-zinc-300 text-lg">
              Welcome to Board Games Store! We provide a wide selection of
              tabletop games for all ages and skill levels. From strategy games
              to family classics, we have something for everyone.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center cursor-default">
            <div className="flex flex-col items-center gap-3 bg-zinc-800 p-6 rounded-lg hover:bg-zinc-700 transition-color duration-300 ease-in-out">
              <Dice5 className="w-10 h-10 text-green-400" />
              <h3 className="text-xl font-semibold">Wide Selection</h3>
              <p className="text-zinc-400 text-sm">
                Explore hundreds of board games from all over the world.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 bg-zinc-800 p-6 rounded-lg hover:bg-zinc-700 transition-color duration-300 ease-in-out">
              <Users className="w-10 h-10 text-green-400" />
              <h3 className="text-xl font-semibold">Community</h3>
              <p className="text-zinc-400 text-sm">
                Join a community of players and enjoy friendly competitions.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 bg-zinc-800 p-6 rounded-lg hover:bg-zinc-700 transition-color duration-300 ease-in-out">
              <Star className="w-10 h-10 text-green-400" />
              <h3 className="text-xl font-semibold">Quality Service</h3>
              <p className="text-zinc-400 text-sm">
                We offer fast shipping, easy returns, and top-notch customer
                support.
              </p>
            </div>
          </section>

          <section className="text-center mt-12">
            <p className="text-zinc-400">
              Our mission is to make board games accessible and fun for
              everyone. Explore, play, and enjoy unforgettable moments with
              friends and family!
            </p>
          </section>
        </div>
      </main>
    </PageWrapper>
  );
};

export default AboutUsPage;

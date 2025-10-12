import { useNavigate } from "react-router";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center space-y-6 bg-zinc-800 min-h-screen text-white">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl text-zinc-400">
        Oops! The page you are looking for does not exist.
      </p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors duration-200 cursor-pointer"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFoundPage;

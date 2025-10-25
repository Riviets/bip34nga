import LoginForm from "../components/features/login/LoginForm";

const LoginPage = () => {
  return (
    <div
      className="flex items-center justify-center 
                    bg-linear-to-br 
                    from-gray-100 via-gray-200 to-gray-100 
                    dark:from-zinc-900 dark:via-zinc-700 dark:to-zinc-900
                    h-screen"
    >
      <LoginForm />
    </div>
  );
};

export default LoginPage;

import PageWrapper from "../components/PageWrapper";
import ProtectedRoute from "../components/ProtectedRoute";
import Button from "../components/ui/Button";
import Title from "../components/ui/Title";

const ProfilePage = () => {
  const openAdmin = () => {
    window.open("/admin", "_blank");
  };

  return (
    <ProtectedRoute>
      <PageWrapper>
        <main className="py-14">
          <div className="max-w-[1260px] px-[10px] mx-auto">
            <Title>Your Profile</Title>
            <Button onClick={openAdmin}>Admin</Button>
          </div>
        </main>
      </PageWrapper>
    </ProtectedRoute>
  );
};

export default ProfilePage;

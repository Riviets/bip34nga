import PageWrapper from "../components/PageWrapper";
import Button from "../components/ui/Button";
import Title from "../components/ui/Title";

const ProfilePage = () => {
  const openAdmin = () => {
    window.open("/admin", "_blank");
  };

  return (
    <PageWrapper>
      <main className="py-14">
        <div className="max-w-[1260px] px-[10px] mx-auto">
          <Title>Your Profile</Title>
          <Button onClick={openAdmin}>Admin</Button>
        </div>
      </main>
    </PageWrapper>
  );
};

export default ProfilePage;

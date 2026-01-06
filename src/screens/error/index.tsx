import { useOrganization } from "@auth0/auth0-acul-react/login";
import AuthLayout from "../../components/AuthLayout";

interface ErrorScreenProps {
  message: string;
}

const ErrorScreen = ({ message }: ErrorScreenProps) => {
  const organization = useOrganization();
  const organizationType =
  organization?.name === "adherent" ? "LMG" : "CNP";
  return (
    <AuthLayout title="Erreur" organizationType={organizationType}>
      <div className="text-center">
        <h2 className="text-xl font-semibold text-red-600 mb-4">
          Une erreur est survenue
        </h2>
        <p className="text-gray-600">{message}</p>
      </div>
    </AuthLayout>
  );
};

export default ErrorScreen;

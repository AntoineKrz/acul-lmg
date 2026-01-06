import { useSignup } from "@auth0/auth0-acul-react";
import { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import { useOrganization } from "@auth0/auth0-acul-react/signup";

const SignupScreen = () => {
  const { signup } = useSignup();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const organization = useOrganization();

  const organizationType =
    organization?.name === "adherent" ? "LMG" : "CNP";

  const validatePassword = (pass: string): boolean => {
    const minLength = pass.length >= 8;
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasLowerCase = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);

    return minLength && hasUpperCase && hasLowerCase && hasNumber;
  };

  const getPasswordStrength = (pass: string): string => {
    if (pass.length === 0) return "";
    if (pass.length < 8) return "Faible";
    if (!validatePassword(pass)) return "Moyen";
    if (pass.length >= 12 && /[!@#$%^&*(),.?":{}|<>]/.test(pass))
      return "Très fort";
    return "Fort";
  };

  const getPasswordStrengthColor = (strength: string): string => {
    switch (strength) {
      case "Faible":
        return "text-red-600";
      case "Moyen":
        return "text-orange-500";
      case "Fort":
        return "text-green-600";
      case "Très fort":
        return "text-green-700";
      default:
        return "text-gray-500";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Format d'email invalide";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (!validatePassword(password)) {
      newErrors.password =
        "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    if (!acceptedTerms) {
      newErrors.terms = "Vous devez accepter les conditions d'utilisation";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    signup({ email, password, username });
  };

  const passwordStrength = getPasswordStrength(password);

  return (
    <AuthLayout title="Créer votre compte" organizationType={organizationType}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            placeholder="Email"
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            required
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Nom d'utilisateur (optionnel)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors({ ...errors, password: "" });
            }}
            placeholder="Mot de passe"
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.password ? "border-red-500" : "border-gray-300"
            }`}
            required
          />
          {password && (
            <p
              className={`text-sm mt-1 ${getPasswordStrengthColor(
                passwordStrength
              )}`}
            >
              Force du mot de passe : {passwordStrength}
            </p>
          )}
          {errors.password && (
            <p className="text-red-600 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <div>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword)
                setErrors({ ...errors, confirmPassword: "" });
            }}
            placeholder="Confirmer le mot de passe"
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.confirmPassword ? "border-red-500" : "border-gray-300"
            }`}
            required
          />
          {errors.confirmPassword && (
            <p className="text-red-600 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            checked={acceptedTerms}
            onChange={(e) => {
              setAcceptedTerms(e.target.checked);
              if (errors.terms) setErrors({ ...errors, terms: "" });
            }}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="terms" className="text-sm text-gray-700">
            J'accepte les{" "}
            <a href="#" className="text-blue-600 hover:underline">
              conditions d'utilisation
            </a>{" "}
            et la{" "}
            <a href="#" className="text-blue-600 hover:underline">
              politique de confidentialité
            </a>
          </label>
        </div>
        {errors.terms && (
          <p className="text-red-600 text-sm -mt-2">{errors.terms}</p>
        )}

        <button
          type="submit"
          className="w-full p-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          S'inscrire
        </button>

        <p className="text-center text-sm text-gray-600">
          Vous avez déjà un compte ?{" "}
          <a href="#" className="text-blue-600 hover:underline font-medium">
            Se connecter
          </a>
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignupScreen;

import { Modal, HelpSection } from "@components/ui";

interface ModalDoubleAuthProps {
  isOpen: boolean;
  onClose: () => void;
  organizationType: "LMG" | "CNP";
}

const ModalDoubleAuth = ({ isOpen, onClose, organizationType }: ModalDoubleAuthProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Qu'est-ce que la double authentification ?"
      organizationType={organizationType}
    >
      <HelpSection organizationType={organizationType} >
        La double authentification est une sécurité additionnelle, en complément
        de celle apportée par votre mot de passe.
      </HelpSection>

      <HelpSection organizationType={organizationType} >
          C'est un processus de vérification qui permet de s'assurer de l'identité
          de la personne derrière un compte.
      </HelpSection>

      <HelpSection organizationType={organizationType} >
          Un code de vérification vous est transmis par SMS ou par appel, lors
          d'une opération sensible ou suite à une longue période d'inactivité de
          votre compte.
      </HelpSection>
    </Modal>
  );
};

export default ModalDoubleAuth;

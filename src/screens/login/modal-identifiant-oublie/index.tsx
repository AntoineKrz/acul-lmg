import { Modal, HelpSection } from "@components/ui";

interface ModalIdentifiantOublieProps {
  isOpen: boolean;
  onClose: () => void;
  organizationType: "LMG" | "CNP";
}

const ModalIdentifiantOublie = ({
  isOpen,
  onClose,
  organizationType,
}: ModalIdentifiantOublieProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Vous avez oublié votre identifiant ?"
      organizationType={organizationType}
    >
      <HelpSection
        title="Où trouver l'adresse e-mail ?"
        organizationType={organizationType}
      >
        Vous pouvez retrouver l'adresse e-mail liée à votre compte en vérifiant
        à quelle adresse nous vous avons adressé nos précédentes communications
      </HelpSection>

      <HelpSection
        title="Où trouver le numéro d'adhésion ?"
        organizationType={organizationType}
      >
        Il est indiqué sur la carte de tiers-payant que vous avez reçue (si vous
        disposez d'un contrat santé), ou dans les courriers que nous vous avons
        envoyés. Il est composé de 9 à 10 caractères.
      </HelpSection>
    </Modal>
  );
};

export default ModalIdentifiantOublie;

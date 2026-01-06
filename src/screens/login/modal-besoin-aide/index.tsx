import {
  Modal,
  Accordion,
  AccordionItem,
  AccordionSubItem,
  useAccordion,
} from "@components/ui";

interface ModalBesoinAideProps {
  isOpen: boolean;
  onClose: () => void;
  organizationType: "LMG" | "CNP";
}

const ModalBesoinAide = ({ isOpen, onClose, organizationType }: ModalBesoinAideProps) => {
  const { openIndex, toggleItem } = useAccordion();
  const isLMG = organizationType === "LMG";
  const bodyFontClass = isLMG ? "font-manrope" : "font-rawline";

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Besoin d'aide ?" organizationType={organizationType}>
      <div className={bodyFontClass}>
        <Accordion>
          <AccordionItem
            title="Vous avez déjà un compte"
            isOpen={openIndex === 0}
            onToggle={() => toggleItem(0)}
            organizationType={organizationType}
          >
            <AccordionSubItem title="Comment se connecter ?" organizationType={organizationType}>
              <p>
                Saisissez votre adresse email (recommandé) ou votre numéro d'adhésion,
                puis renseignez votre mot de passe. Si vous aviez déjà un compte La Mutuelle Générale,
                saisissez les mêmes identifiants pour vous connecter.
              </p>
            </AccordionSubItem>

            <AccordionSubItem title="Où trouver le numéro d'adhésion ?" organizationType={organizationType}>
              <p>
                Il est indiqué sur la carte de tiers-payant que vous avez reçu (si vous disposez
                d'un contrat santé) ou dans les courriers ou emails que nous vous avons envoyés.
                Il est composé de 9 à 10 caractères.
              </p>
            </AccordionSubItem>
          </AccordionItem>

          <AccordionItem
            title="Vous n'avez pas de compte"
            isOpen={openIndex === 1}
            onToggle={() => toggleItem(1)}
            organizationType={organizationType}
          >
            <AccordionSubItem title="Comment créer un compte ?" organizationType={organizationType}>
              <p>
                Cliquez sur le bouton « Créer mon compte » et accédez au formulaire dédié.
                Votre numéro d'adhésion vous sera demandé.
              </p>
            </AccordionSubItem>

            <AccordionSubItem title="Où trouver le numéro d'adhésion ?" organizationType={organizationType}>
              <p>
                Il est indiqué sur la carte de tiers-payant que vous avez reçu (si vous disposez
                d'un contrat santé) ou dans les courriers ou emails que nous vous avons envoyés.
                Il est composé de 9 à 10 caractères.
              </p>
            </AccordionSubItem>
          </AccordionItem>

          <AccordionItem
            title="Contactez l'asistance"
            isOpen={openIndex === 2}
            onToggle={() => toggleItem(2)}
            organizationType={organizationType}
          >
            <AccordionSubItem title="Un problème pour vous connecter ?" organizationType={organizationType}>
              <p>
                Appelez le 09 69 32 24 55<br />
                (du lundi au vendredi de 8h à 20h (service gratuit + prix d'un appel))
              </p>
            </AccordionSubItem>

            <AccordionSubItem title="Un problème avec l'assistance visuelle ?" organizationType={organizationType}>
              <p>
                Partagez votre bureau avec un agent
              </p>
            </AccordionSubItem>
          </AccordionItem>
        </Accordion>
      </div>
    </Modal>
  );
};

export default ModalBesoinAide;

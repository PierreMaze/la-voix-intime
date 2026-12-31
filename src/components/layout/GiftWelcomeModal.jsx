import { useEffect, useRef } from 'react';
import { TbClock } from 'react-icons/tb';
import { WhatsappIcon, ZoomIcon } from '../icons/BrandIcons';
import './GiftWelcomeModal.css';

export default function GiftWelcomeModal({ isOpen, promotionActive = false, recording = false, onClose }) {
  const dialogRef = useRef(null);
  const regularPrice = recording ? 65 : 59;
  const displayedPrice = promotionActive ? (recording ? 61 : 55) : regularPrice;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      const content = dialog.querySelector('.gift-welcome__content');
      if (content) content.scrollTop = 0;
    } else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    else onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      className="gift-welcome"
      aria-labelledby="gift-welcome-title"
      aria-describedby="gift-welcome-description"
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      {promotionActive && <span className="gift-welcome__ribbon">OFFRE DE NOËL</span>}

      <button
        className="dialog-close gift-welcome__close"
        type="button"
        aria-label="Fermer la fenêtre"
        autoFocus
        onClick={closeModal}
      >
        <span aria-hidden="true">×</span>
      </button>

      <div className="gift-welcome__visual">
        <picture className="gift-welcome__poster">
          <source
            media="(min-width: 760px)"
            srcSet="/assets/img/offres/bon-cadeau-modal-desktop-9-16.png"
          />
          <img src="/assets/img/offres/bon-cadeau-modal-mobile-16-9.png" alt="" />
        </picture>

        <div className="gift-welcome__image-copy">
          <img
            className="gift-welcome__image-logo"
            src="/la-voix-intime-logo-transparent.png"
            alt="La Voix Intime"
          />
          <h2 className="gift-welcome__image-title">Bon cadeau</h2>
          <p className="gift-welcome__image-subtitle">{recording ? 'Tirage individuel + MP4' : 'Tirage individuel'}</p>
          <p className="gift-welcome__image-price">
            <strong>{displayedPrice} €</strong>
            {promotionActive && <span>au lieu de <s>{regularPrice} €</s></span>}
          </p>
          <p className="gift-welcome__image-reservation">
            <span>Réservez dès maintenant </span>
            <span>votre bon cadeau</span>
          </p>
        </div>
      </div>

      <section className="gift-welcome__content">
        <p className="gift-welcome__eyebrow">{promotionActive ? 'Offre spéciale Noël · 2027' : 'Bon cadeau'}</p>
        <h1 className="gift-welcome__title" id="gift-welcome-title">
          Offrez de la clarté plutôt qu’un objet.
        </h1>
        <p className="gift-welcome__description" id="gift-welcome-description">
          Une parenthèse privilégiée pour mieux se comprendre, éclairer ses
          questionnements et aborder 2027 avec davantage de confiance.
        </p>

        <div className="gift-welcome__service-details" aria-label="Durée et format de la séance">
          <span className="gift-welcome__service-item gift-welcome__service-duration">
            <TbClock aria-hidden="true" focusable="false" />
            60 minutes
          </span>
          <span className="gift-welcome__service-item gift-welcome__service-format">
            <span>En visio sur</span>
            <span className="gift-welcome__platform with-icon">
              <WhatsappIcon />WhatsApp,
            </span>
            <span className="gift-welcome__platform with-icon">
              <ZoomIcon />Zoom
            </span>
            <span>ou autre</span>
          </span>
        </div>

        <div className="gift-welcome__offer" aria-label="Tarif et durée">
          <p className="gift-welcome__price">
            <strong>{displayedPrice} €</strong>
            {promotionActive && <span>au lieu de <s>{regularPrice} €</s></span>}
          </p>
          <p className="gift-welcome__duration">{recording ? 'Avec enregistrement MP4' : 'Un tirage individuel'}</p>
        </div>

        <ol className="gift-welcome__steps" aria-label="Les étapes du bon cadeau">
          <li>Vous réservez et réglez par téléphone.</li>
          <li>Vous recevez le bon personnalisé par mail, prêt à imprimer.</li>
          <li>La personne qui le reçoit me contacte pour convenir un rendez-vous.</li>
        </ol>

        <div className="gift-welcome__actions">
          <a className="gift-welcome__cta" href="tel:+33646849352">
            Réserver mon bon cadeau
            <strong>06 46 84 93 52</strong>
          </a>
          <div className="gift-welcome__email-group">
            <a
              className="gift-welcome__email"
              href={`mailto:lavoixintime@gmail.com?subject=${encodeURIComponent(`Réservation — Bon cadeau tirage individuel${recording ? ' avec enregistrement MP4' : ''}`)}`}
            >
              Réserver par email
            </a>
            <p className="gift-welcome__payment-note">
              Paiement par virement bancaire : un IBAN vous sera transmis pour le règlement.
            </p>
          </div>
        </div>
      </section>
    </dialog>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CardArtwork from "@/components/lorcana/CardArtwork";
import StatGrid from "@/components/lorcana/StatGrid";
import CardPrices from "@/components/lorcana/CardPrices";
import TagChip from "@/components/ui/TagChip";
import ConfirmationDialog from "@/components/ui/ConfirmationDialog";
import { CardText } from "@/components/lorcana/CardText";
import { getTypes, normalizeInk, normalizeLabel } from "@/lib";
import { INK_LABELS } from "@/lib/constants";
import type { LorcanaCard } from "@/types";
import { useAuth } from "@/lib/auth";

import { useFavoritesStore, useUserCardsStore } from "@/store/";
import {
  translateText,
  saveCardToUser,
  removeCardFromUser,
  updateCardQuantity as updateQuantityAction,
} from "@/actions/";

import { ModalCardActions } from "./ModalCardActions";
import { ModalQuantitySelector } from "./ModalQuantitySelector";
import ShareButton from "@/components/ui/ShareButton";

const getImage = (card: LorcanaCard): string =>
  card.image_uris?.digital?.normal ||
  card.image_uris?.digital?.large ||
  card.image_uris?.digital?.small ||
  "";

interface GalleryCardModalProps {
  selected: LorcanaCard | null;
  onClose: () => void;
  hideActions?: boolean;
}

export default function GalleryCardModal({
  selected,
  onClose,
  hideActions = false,
}: GalleryCardModalProps) {
  const { user } = useAuth();
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const { addSavedCardId, removeSavedCardId, isSaved, updateCardQuantity } =
    useUserCardsStore();

  const isCardFavorite = selected ? isFavorite(String(selected.id)) : false;
  const isCardSaved = selected ? isSaved(String(selected.id)) : false;

  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [translatedFlavor, setTranslatedFlavor] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [translateError, setTranslateError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [localQuantity, setLocalQuantity] = useState(1);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = "card-modal-title";
  const descriptionId = "card-modal-description";

  useEffect(() => {
    if (selected?.quantity) {
      setLocalQuantity(selected.quantity);
    } else {
      setLocalQuantity(1);
    }
  }, [selected?.id, selected?.quantity]);

  const handleFavoriteClick = () => {
    if (selected) {
      toggleFavorite(String(selected.id));
    }
  };

  const handleSaveClick = async () => {
    if (!selected) return;

    setIsSaving(true);
    setSaveError(null);

    if (isCardSaved) {
      const result = await removeCardFromUser(String(selected.id));
      if (result.success) {
        removeSavedCardId(String(selected.id));
      } else {
        setSaveError(result.error || "Error al eliminar la carta");
      }
    } else {
      const result = await saveCardToUser(selected);
      if (result.success) {
        addSavedCardId(String(selected.id));
      } else {
        setSaveError(result.error || "Error al guardar la carta");
      }
    }
    setIsSaving(false);
  };

  const handleUpdateQuantity = async (newQty: number) => {
    if (!selected || newQty < 1 || newQty > 10) return;

    setIsUpdatingQuantity(true);
    const result = await updateQuantityAction(String(selected.id), newQty);
    if (result.success) {
      setLocalQuantity(newQty);
      if (selected) selected.quantity = newQty;
      updateCardQuantity(String(selected.id), newQty);
    }
    setIsUpdatingQuantity(false);
  };

  const handleDeleteConfirm = async () => {
    if (!selected) return;
    setIsSaving(true);
    const result = await removeCardFromUser(String(selected.id));
    if (result.success) {
      removeSavedCardId(String(selected.id));
      setIsConfirmingDelete(false);
      onClose();
    } else {
      setSaveError(result.error || "Error al eliminar");
      setIsConfirmingDelete(false);
    }
    setIsSaving(false);
  };

  const handleTranslateClick = async () => {
    if (!selected?.text && !selected?.flavor_text) return;

    if (translatedText !== null || translatedFlavor !== null) {
      setTranslatedText(null);
      setTranslatedFlavor(null);
      return;
    }

    setIsTranslating(true);
    setTranslateError(null);

    const textsToTranslate = [
      selected.text ? translateText(selected.text, "en", "es") : null,
      selected.flavor_text
        ? translateText(selected.flavor_text, "en", "es")
        : null,
    ];

    const results = await Promise.all(textsToTranslate);

    const textResult = results[0];
    const flavorResult = results[1];

    if (
      textResult &&
      "translatedText" in textResult &&
      textResult.translatedText
    ) {
      setTranslatedText(textResult.translatedText);
    } else if (textResult && "error" in textResult && textResult.error) {
      setTranslateError(textResult.error);
    }

    if (
      flavorResult &&
      "translatedText" in flavorResult &&
      flavorResult.translatedText
    ) {
      setTranslatedFlavor(flavorResult.translatedText);
    } else if (flavorResult && "error" in flavorResult && flavorResult.error) {
      setTranslateError(flavorResult.error);
    }

    setIsTranslating(false);
  };

  useEffect(() => {
    if (!selected) return undefined;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
    );
    const first = focusable?.[0] || closeButtonRef.current;
    first?.focus();
    return () => {
      previousFocusRef.current?.focus();
    };
  }, [selected]);

  useEffect(() => {
    if (!selected) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  useEffect(() => {
    setTranslatedText(null);
    setTranslatedFlavor(null);
    setTranslateError(null);
    setSaveError(null);
  }, [selected?.id]);

  if (!selected) {
    return null;
  }

  const cardName = selected.name ?? "Carta";
  const inkKey = selected.ink?.toLowerCase() ?? "";
  const inkIcon = inkKey in INK_LABELS ? `/images/inks/${inkKey}.png` : null;

  return (
    <>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-[clamp(16px,4vw,32px)]">
        <div
          className="absolute inset-0 bg-[rgba(18,16,15,0.55)] backdrop-blur-[2px]"
          onClick={onClose}
        ></div>
        <div
          ref={dialogRef}
          className="relative z-[2] w-full max-w-[900px] overflow-auto rounded-[20px] bg-[var(--surface)] p-6 shadow-[var(--panel-shadow)] max-h-[calc(100vh-(clamp(16px,4vw,32px)*2))] max-[900px]:pt-12 max-[900px]:text-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
        >
          <div className="absolute right-4 top-4 flex items-center gap-3">
            <ShareButton
              url={
                selected.set?.code && selected.collector_number
                  ? `/cartas/${selected.set.code}-${selected.collector_number}`
                  : `/galeria?card=${String(selected.id)}`
              }
              title={`${cardName}${selected.version ? `, ${selected.version}` : ""} — Archivo del Reino`}
              description={selected.text ?? ""}
            />
            <button
              ref={closeButtonRef}
              className="text-[0.9rem] text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              onClick={onClose}
              type="button"
            >
              Cerrar
            </button>
          </div>
          <div className="grid items-stretch gap-6 [grid-template-columns:minmax(240px,1fr)_1.4fr] max-[900px]:grid-cols-1 max-[900px]:items-center">
            <CardArtwork
              image={getImage(selected)}
              alt={cardName}
              wrapperClassName="aspect-[5/7] w-full max-w-[360px] self-start overflow-hidden rounded-[16px] max-[900px]:mx-auto max-[900px]:mt-2 max-[900px]:self-center"
              imageClassName="h-full w-full object-contain"
            />
            <div className="flex h-full flex-col max-[900px]:text-center">
              <div className="mb-3 mt-3 flex flex-col gap-3.5">
                <p className="text-[0.75rem] uppercase tracking-[2px]">
                  {selected.set?.name || "Set"} · {selected.collector_number}
                </p>
                <h3
                  id={titleId}
                  className="font-[var(--font-title)] text-[1.5rem] flex items-center gap-2 max-[900px]:justify-center"
                >
                  <span className="flex flex-col gap-1">
                    {cardName}
                    {selected.version ? (
                      <span className="font-body text-[1rem] font-normal text-[var(--muted)]">
                        {selected.version}
                      </span>
                    ) : null}
                  </span>

                  <ModalCardActions
                    user={user}
                    hideActions={hideActions}
                    isTranslating={isTranslating}
                    translatedText={translatedText}
                    onTranslateClick={handleTranslateClick}
                    isCardFavorite={isCardFavorite}
                    onFavoriteClick={handleFavoriteClick}
                    isSaving={isSaving}
                    isCardSaved={isCardSaved}
                    onSaveClick={handleSaveClick}
                    onDeleteClick={() => setIsConfirmingDelete(true)}
                  />
                </h3>

                <p
                  id={descriptionId}
                  className="min-h-[4.5rem] whitespace-pre-line text-[var(--muted)]"
                >
                  {translatedText !== null ? (
                    <CardText text={translatedText} />
                  ) : (
                    <CardText text={selected.text ?? ""} />
                  )}
                </p>
                {translateError && (
                  <p className="text-[var(--alert-ink)] text-sm">
                    {translateError}
                  </p>
                )}
                {saveError && (
                  <p className="text-[var(--alert-ink)] text-sm">{saveError}</p>
                )}
                {selected.flavor_text ? (
                  <>
                    <span
                      className="h-px w-full bg-current text-[var(--muted)]"
                      aria-hidden="true"
                    ></span>
                    <p className="italic text-[var(--muted)]">
                      {translatedFlavor !== null ? (
                        <CardText text={translatedFlavor} />
                      ) : (
                        <CardText text={selected.flavor_text} />
                      )}
                    </p>
                  </>
                ) : null}
              </div>
              <div className="mt-auto flex flex-col gap-3">
                {hideActions && user && (
                  <ModalQuantitySelector
                    quantity={localQuantity}
                    isUpdating={isUpdatingQuantity}
                    onUpdateQuantity={handleUpdateQuantity}
                  />
                )}
                <StatGrid card={selected} />
                <CardPrices card={selected} />
                <div className="flex flex-wrap justify-center gap-3 max-[900px]:justify-center">
                  <TagChip>
                    <span className="flex items-center gap-1.5">
                      {inkIcon ? (
                        <Image
                          src={inkIcon}
                          alt=""
                          width={16}
                          height={18}
                          className="select-none"
                        />
                      ) : null}
                      {normalizeInk(selected.ink)}
                    </span>
                  </TagChip>
                  {getTypes(selected).map((item) => (
                    <TagChip key={item}>{item}</TagChip>
                  ))}
                  <span className="w-4" />
                  <TagChip>{normalizeLabel(selected.rarity)}</TagChip>
                  <span className="w-4" />
                  {(selected.classifications || []).map((item) => (
                    <TagChip key={item}>{item}</TagChip>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmationDialog
        isOpen={isConfirmingDelete}
        title="¿Eliminar de tu colección?"
        message={`Esta acción quitará a "${selected.name}" de tu carpeta personal. No podrás deshacer este cambio.`}
        confirmLabel="Eliminar carta"
        cancelLabel="Mantener carta"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsConfirmingDelete(false)}
        isDestructive={true}
      />
    </>
  );
}

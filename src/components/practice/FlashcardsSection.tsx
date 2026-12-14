import React, { useMemo } from 'react';
import { VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import type { VocabCategoryId } from '../../types/lexora';
import { Card } from '../common/Card';
import { FlashcardDeck } from './FlashcardDeck';

export const FlashcardsSection: React.FC = () => {
  const {
    state,
    targetVocab,
    flashcardPreset,
    setFlashcardPreset,
    isWordFavorite,
    isWordNeedPractice,
    openLearnSection,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();

  const deckCards = useMemo(() => {
    if (flashcardPreset.source === 'favorites') {
      return targetVocab.filter((item) => isWordFavorite(item.id));
    }
    if (flashcardPreset.source === 'need-practice') {
      return targetVocab.filter((item) => isWordNeedPractice(item.id));
    }
    if (flashcardPreset.source === 'category' && flashcardPreset.category) {
      return targetVocab.filter((item) => item.category === flashcardPreset.category);
    }
    if (flashcardPreset.source === 'custom-list' && flashcardPreset.listId) {
      return targetVocab.filter(
        (item) => item.isCustom && item.listIds?.includes(flashcardPreset.listId!)
      );
    }
    return targetVocab;
  }, [targetVocab, flashcardPreset, isWordFavorite, isWordNeedPractice]);

  const deckTitle = useMemo(() => {
    if (flashcardPreset.source === 'favorites') return 'Favorites';
    if (flashcardPreset.source === 'need-practice') return 'Need Practice';
    if (flashcardPreset.source === 'category' && flashcardPreset.category) {
      return (
        VOCAB_CATEGORIES.find((c) => c.id === flashcardPreset.category)?.label ??
        'Category'
      );
    }
    if (flashcardPreset.source === 'custom-list' && flashcardPreset.listId) {
      return (
        state.customLists.find((l) => l.id === flashcardPreset.listId)?.name ??
        'Custom List'
      );
    }
    return `All ${targetLang.name}`;
  }, [flashcardPreset, state.customLists, targetLang.name]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
            Interactive Flashcards
          </h1>
          <p className="text-sm text-muted mt-0.5">
            Flip to test recall, mark words as Known (+5 XP), or flag them for Revision.
          </p>
        </div>
      </div>

      {/* Deck Source Selector */}
      <Card padding="sm" className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFlashcardPreset({ source: 'all' })}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              flashcardPreset.source === 'all'
                ? 'bg-[#58CC02] text-white'
                : 'bg-app border border-theme text-muted hover:text-main'
            }`}
          >
            All ({targetVocab.length})
          </button>

          <button
            type="button"
            onClick={() => setFlashcardPreset({ source: 'favorites' })}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              flashcardPreset.source === 'favorites'
                ? 'bg-[#58CC02] text-white'
                : 'bg-app border border-theme text-muted hover:text-main'
            }`}
          >
            Favorites ({targetVocab.filter((v) => isWordFavorite(v.id)).length})
          </button>

          <button
            type="button"
            onClick={() => setFlashcardPreset({ source: 'need-practice' })}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              flashcardPreset.source === 'need-practice'
                ? 'bg-[#58CC02] text-white'
                : 'bg-app border border-theme text-muted hover:text-main'
            }`}
          >
            Need Practice ({targetVocab.filter((v) => isWordNeedPractice(v.id)).length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select vocabulary category deck"
            value={
              flashcardPreset.source === 'category'
                ? flashcardPreset.category ?? ''
                : ''
            }
            onChange={(e) => {
              if (e.target.value) {
                setFlashcardPreset({
                  source: 'category',
                  category: e.target.value as VocabCategoryId,
                });
              } else {
                setFlashcardPreset({ source: 'all' });
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-app border border-theme text-xs font-semibold text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
          >
            <option value="">Filter by Category...</option>
            {VOCAB_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          {state.customLists.length > 0 && (
            <select
              aria-label="Select custom vocabulary list deck"
              value={
                flashcardPreset.source === 'custom-list'
                  ? flashcardPreset.listId ?? ''
                  : ''
              }
              onChange={(e) => {
                if (e.target.value) {
                  setFlashcardPreset({
                    source: 'custom-list',
                    listId: e.target.value,
                  });
                } else {
                  setFlashcardPreset({ source: 'all' });
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-app border border-theme text-xs font-semibold text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
            >
              <option value="">Custom List...</option>
              {state.customLists.map((list) => (
                <option key={list.id} value={list.id}>
                  {list.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </Card>

      <FlashcardDeck
        cards={deckCards}
        deckTitle={deckTitle}
        emptyTitle={`No cards in "${deckTitle}"`}
        emptyDescription="Add favorites in Vocabulary Explorer, mark cards as Need Practice, or select All Words."
        onEmptyAction={() => openLearnSection('vocabulary')}
        emptyActionLabel="Go to Vocabulary"
      />
    </div>
  );
};

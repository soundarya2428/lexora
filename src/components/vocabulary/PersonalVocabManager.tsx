import React, { useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  FolderPlus,
  Heart,
  Layers,
  Plus,
  Search,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import type { CustomVocabWord, VocabCategoryId } from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

interface WordFormState {
  word: string;
  meaning: string;
  phonetic: string;
  sentence: string;
  sentenceTranslation: string;
  category: VocabCategoryId;
  listIds: string[];
}

const EMPTY_FORM: WordFormState = {
  word: '',
  meaning: '',
  phonetic: '',
  sentence: '',
  sentenceTranslation: '',
  category: 'conversations',
  listIds: [],
};

export const PersonalVocabManager: React.FC = () => {
  const {
    state,
    targetVocab,
    isWordLearned,
    isWordFavorite,
    toggleLearnedWord,
    toggleFavoriteWord,
    addCustomWord,
    updateCustomWord,
    deleteCustomWord,
    createCustomList,
    deleteCustomList,
    toggleWordInList,
    openPracticeSection,
    speak,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();

  const [savedSearch, setSavedSearch] = useState('');
  const [selectedListFilter, setSelectedListFilter] = useState<'all-saved' | 'favorites' | 'personal' | string>('all-saved');

  // Custom List Form
  const [showListForm, setShowListForm] = useState(false);
  const [listName, setListName] = useState('');
  const [listDesc, setListDesc] = useState('');
  const [listError, setListError] = useState('');

  // Custom Word Modal / Inline Form
  const [showWordForm, setShowWordForm] = useState(false);
  const [editingWordId, setEditingWordId] = useState<string | null>(null);
  const [wordForm, setWordForm] = useState<WordFormState>(EMPTY_FORM);
  const [wordError, setWordError] = useState('');

  const personalWordsForTarget = useMemo(
    () =>
      state.customWords.filter(
        (cw) => cw.targetLanguage === state.profile.targetLanguage
      ),
    [state.customWords, state.profile.targetLanguage]
  );

  const favoriteItems = useMemo(
    () => targetVocab.filter((item) => isWordFavorite(item.id)),
    [targetVocab, isWordFavorite]
  );

  const filteredSavedItems = useMemo(() => {
    let base = targetVocab.filter(
      (item) => item.isCustom || isWordFavorite(item.id)
    );

    if (selectedListFilter === 'favorites') {
      base = favoriteItems;
    } else if (selectedListFilter === 'personal') {
      base = base.filter((item) => item.isCustom);
    } else if (selectedListFilter !== 'all-saved') {
      base = base.filter(
        (item) => item.isCustom && item.listIds?.includes(selectedListFilter)
      );
    }

    const q = savedSearch.trim().toLowerCase();
    if (!q) return base;

    return base.filter(
      (item) =>
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.sentence.toLowerCase().includes(q) ||
        item.phonetic.toLowerCase().includes(q)
    );
  }, [targetVocab, favoriteItems, selectedListFilter, savedSearch, isWordFavorite]);

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (listName.trim().length < 2) {
      setListError('List name must be at least 2 characters.');
      return;
    }
    createCustomList(listName, listDesc);
    setListName('');
    setListDesc('');
    setListError('');
    setShowListForm(false);
  };

  const openAddWordModal = () => {
    setEditingWordId(null);
    setWordForm({
      ...EMPTY_FORM,
      listIds:
        selectedListFilter !== 'all-saved' &&
        selectedListFilter !== 'favorites' &&
        selectedListFilter !== 'personal'
          ? [selectedListFilter]
          : [],
    });
    setWordError('');
    setShowWordForm(true);
  };

  const openEditWordModal = (cw: CustomVocabWord) => {
    setEditingWordId(cw.id);
    setWordForm({
      word: cw.word,
      meaning: cw.meaning,
      phonetic: cw.phonetic,
      sentence: cw.sentence,
      sentenceTranslation: cw.sentenceTranslation,
      category: cw.category,
      listIds: cw.listIds,
    });
    setWordError('');
    setShowWordForm(true);
  };

  const handleSaveWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wordForm.word.trim() || !wordForm.meaning.trim()) {
      setWordError('Both the target word and its meaning are required.');
      return;
    }

    const payload = {
      word: wordForm.word,
      meaning: wordForm.meaning,
      phonetic: wordForm.phonetic,
      sentence: wordForm.sentence || `${wordForm.word.trim()}`,
      sentenceTranslation: wordForm.sentenceTranslation || `${wordForm.meaning.trim()}`,
      category: wordForm.category,
      listIds: wordForm.listIds,
    };

    if (editingWordId) {
      updateCustomWord(editingWordId, payload);
    } else {
      addCustomWord(payload);
    }

    setShowWordForm(false);
    setEditingWordId(null);
    setWordForm(EMPTY_FORM);
    setWordError('');
  };

  const toggleFormListId = (listId: string) => {
    setWordForm((prev) => ({
      ...prev,
      listIds: prev.listIds.includes(listId)
        ? prev.listIds.filter((id) => id !== listId)
        : [...prev.listIds, listId],
    }));
  };

  const handlePracticeCurrentFilter = () => {
    if (selectedListFilter === 'favorites') {
      openPracticeSection('flashcards', { source: 'favorites' });
    } else if (
      selectedListFilter !== 'all-saved' &&
      selectedListFilter !== 'personal'
    ) {
      openPracticeSection('flashcards', {
        source: 'custom-list',
        listId: selectedListFilter,
      });
    } else {
      openPracticeSection('flashcards', { source: 'favorites' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-display font-extrabold text-main">
            Personal Vocabulary & Custom Lists
          </h2>
          <p className="text-xs sm:text-sm text-muted mt-0.5">
            Manage {targetLang.name} favorites ({favoriteItems.length}), personal words (
            {personalWordsForTarget.length}), and custom study lists ({state.customLists.length}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowListForm((s) => !s)}>
            <FolderPlus className="w-4 h-4" />
            New List
          </Button>
          <Button size="sm" onClick={openAddWordModal}>
            <Plus className="w-4 h-4" />
            Add Personal Word
          </Button>
          <Button
            variant="secondary"
            size="sm"
            disabled={filteredSavedItems.length === 0}
            onClick={handlePracticeCurrentFilter}
          >
            <Layers className="w-4 h-4" />
            Practice in Flashcards
          </Button>
        </div>
      </Card>

      {/* New Custom List Form */}
      {showListForm && (
        <Card elevated>
          <form onSubmit={handleCreateList} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-main">Create Custom Vocabulary List</h3>
              <button
                type="button"
                onClick={() => setShowListForm(false)}
                className="p-1 rounded-lg text-muted hover:text-main cursor-pointer"
                aria-label="Close list form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="list-name" className="block text-xs font-semibold text-muted mb-1">
                  List Name *
                </label>
                <input
                  id="list-name"
                  type="text"
                  value={listName}
                  onChange={(e) => {
                    setListName(e.target.value);
                    if (listError) setListError('');
                  }}
                  placeholder="e.g., Travel Essentials"
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>
              <div>
                <label htmlFor="list-desc" className="block text-xs font-semibold text-muted mb-1">
                  Description (optional)
                </label>
                <input
                  id="list-desc"
                  type="text"
                  value={listDesc}
                  onChange={(e) => setListDesc(e.target.value)}
                  placeholder="e.g., Words for my upcoming trip"
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>
            </div>
            {listError && <p className="text-xs text-red-500 font-medium">{listError}</p>}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={() => setShowListForm(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                Create List
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Add / Edit Personal Word Form */}
      {showWordForm && (
        <Card elevated>
          <form onSubmit={handleSaveWord} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-display font-extrabold text-main">
                {editingWordId ? 'Edit Personal Word' : `Add Personal ${targetLang.name} Word`}
              </h3>
              <button
                type="button"
                onClick={() => setShowWordForm(false)}
                className="p-1 rounded-lg text-muted hover:text-main cursor-pointer"
                aria-label="Close word form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label htmlFor="cw-word" className="block text-xs font-semibold text-muted mb-1">
                  {targetLang.name} Word *
                </label>
                <input
                  id="cw-word"
                  type="text"
                  value={wordForm.word}
                  onChange={(e) => setWordForm((f) => ({ ...f, word: e.target.value }))}
                  placeholder={`Word in ${targetLang.name}`}
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>

              <div>
                <label htmlFor="cw-meaning" className="block text-xs font-semibold text-muted mb-1">
                  Meaning *
                </label>
                <input
                  id="cw-meaning"
                  type="text"
                  value={wordForm.meaning}
                  onChange={(e) => setWordForm((f) => ({ ...f, meaning: e.target.value }))}
                  placeholder="Translation / meaning"
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>

              <div>
                <label htmlFor="cw-phonetic" className="block text-xs font-semibold text-muted mb-1">
                  Phonetic Pronunciation
                </label>
                <input
                  id="cw-phonetic"
                  type="text"
                  value={wordForm.phonetic}
                  onChange={(e) => setWordForm((f) => ({ ...f, phonetic: e.target.value }))}
                  placeholder="e.g., /boʊnˈʒuːr/"
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="cw-cat" className="block text-xs font-semibold text-muted mb-1">
                  Category
                </label>
                <select
                  id="cw-cat"
                  value={wordForm.category}
                  onChange={(e) =>
                    setWordForm((f) => ({
                      ...f,
                      category: e.target.value as VocabCategoryId,
                    }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                >
                  {VOCAB_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cw-sent" className="block text-xs font-semibold text-muted mb-1">
                  Example Sentence
                </label>
                <input
                  id="cw-sent"
                  type="text"
                  value={wordForm.sentence}
                  onChange={(e) => setWordForm((f) => ({ ...f, sentence: e.target.value }))}
                  placeholder="Example usage"
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>

              <div>
                <label htmlFor="cw-trans" className="block text-xs font-semibold text-muted mb-1">
                  Sentence Translation
                </label>
                <input
                  id="cw-trans"
                  type="text"
                  value={wordForm.sentenceTranslation}
                  onChange={(e) =>
                    setWordForm((f) => ({ ...f, sentenceTranslation: e.target.value }))
                  }
                  placeholder="Translated example"
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>
            </div>

            {state.customLists.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-muted mb-1.5">Assign to Lists</div>
                <div className="flex flex-wrap gap-2">
                  {state.customLists.map((list) => {
                    const checked = wordForm.listIds.includes(list.id);
                    return (
                      <button
                        key={list.id}
                        type="button"
                        onClick={() => toggleFormListId(list.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#58CC02] text-white border-[#58CC02]'
                            : 'bg-card text-muted border-theme hover:text-main'
                        }`}
                      >
                        {list.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {wordError && <p className="text-xs text-red-500 font-medium">{wordError}</p>}

            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={() => setShowWordForm(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                {editingWordId ? 'Save Changes' : 'Add Word'}
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Custom Lists Chips & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedListFilter('all-saved')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedListFilter === 'all-saved'
                ? 'bg-[#58CC02] text-white'
                : 'bg-card border border-theme text-muted hover:text-main'
            }`}
          >
            All Saved
          </button>
          <button
            type="button"
            onClick={() => setSelectedListFilter('favorites')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedListFilter === 'favorites'
                ? 'bg-[#58CC02] text-white'
                : 'bg-card border border-theme text-muted hover:text-main'
            }`}
          >
            Favorites ({favoriteItems.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedListFilter('personal')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              selectedListFilter === 'personal'
                ? 'bg-[#58CC02] text-white'
                : 'bg-card border border-theme text-muted hover:text-main'
            }`}
          >
            Personal Words ({personalWordsForTarget.length})
          </button>

          {state.customLists.map((list) => {
            const active = selectedListFilter === list.id;
            const count = personalWordsForTarget.filter((cw) =>
              cw.listIds.includes(list.id)
            ).length;
            return (
              <div key={list.id} className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => setSelectedListFilter(list.id)}
                  className={`px-3 py-1.5 rounded-l-xl text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#58CC02] text-white'
                      : 'bg-card border border-theme text-muted hover:text-main'
                  }`}
                >
                  {list.name} ({count})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedListFilter === list.id) {
                      setSelectedListFilter('all-saved');
                    }
                    deleteCustomList(list.id);
                  }}
                  aria-label={`Delete list ${list.name}`}
                  title={`Delete list ${list.name}`}
                  className="px-2 py-1.5 rounded-r-xl bg-card border border-l-0 border-theme text-muted hover:text-red-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={savedSearch}
            onChange={(e) => setSavedSearch(e.target.value)}
            placeholder="Search saved words..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-card border border-theme text-sm text-main placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
          />
        </div>
      </div>

      {/* Saved / Personal Word Cards */}
      {filteredSavedItems.length === 0 ? (
        <Card className="text-center py-10 space-y-3">
          <p className="text-sm font-semibold text-main">
            No saved or personal words match this view yet.
          </p>
          <p className="text-xs text-muted max-w-md mx-auto">
            Heart any word in the Vocabulary Explorer to add it to Favorites, or click "Add Personal Word" to build your own list.
          </p>
          <div className="pt-1">
            <Button size="sm" onClick={openAddWordModal}>
              <Plus className="w-4 h-4" />
              Add Personal Word
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSavedItems.map((item) => {
            const learned = isWordLearned(item.id);
            const fav = isWordFavorite(item.id);
            const rawCustom = item.isCustom
              ? personalWordsForTarget.find((cw) => cw.id === item.id)
              : undefined;

            return (
              <Card key={item.id} className="flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        {item.isCustom && (
                          <span className="px-2 py-0.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[10px] font-bold uppercase">
                            Personal
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full bg-elevated border border-theme text-[10px] font-semibold text-muted">
                          {VOCAB_CATEGORIES.find((c) => c.id === item.category)?.label}
                        </span>
                      </div>
                      <h3 className="text-lg font-display font-extrabold text-main">
                        {item.word}
                      </h3>
                      {item.phonetic && (
                        <div className="text-xs text-muted font-mono">{item.phonetic}</div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speak(item.word)}
                        aria-label={`Play pronunciation for ${item.word}`}
                        className="p-2 rounded-xl bg-elevated border border-theme text-[#46A302] dark:text-[#58CC02] hover:bg-soft-green/50 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavoriteWord(item.id)}
                        aria-label={fav ? 'Remove favorite' : 'Add favorite'}
                        className={`p-2 rounded-xl border cursor-pointer ${
                          fav
                            ? 'bg-rose-500/10 border-rose-500/40 text-rose-500'
                            : 'bg-elevated border-theme text-muted hover:text-main'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className="text-sm font-bold text-[#46A302] dark:text-[#58CC02] mt-2">
                    {item.meaning}
                  </div>

                  <div className="mt-2.5 p-3 rounded-xl bg-app border border-theme space-y-1">
                    <p className="text-xs font-medium text-main">{item.sentence}</p>
                    <p className="text-xs text-muted">{item.sentenceTranslation}</p>
                  </div>

                  {rawCustom && state.customLists.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-3">
                      <span className="text-[11px] font-semibold text-muted">Lists:</span>
                      {state.customLists.map((list) => {
                        const inList = rawCustom.listIds.includes(list.id);
                        return (
                          <button
                            key={list.id}
                            type="button"
                            onClick={() => toggleWordInList(rawCustom.id, list.id)}
                            className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                              inList
                                ? 'bg-[#58CC02]/15 border-[#58CC02]/50 text-[#46A302] dark:text-[#58CC02]'
                                : 'bg-app border-theme text-muted'
                            }`}
                          >
                            {inList ? '✓ ' : '+ '}
                            {list.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-theme">
                  <Button
                    variant={learned ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => toggleLearnedWord(item.id)}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {learned ? 'Learned' : 'Mark Learned'}
                  </Button>

                  {rawCustom && (
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditWordModal(rawCustom)}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-600"
                        onClick={() => deleteCustomWord(rawCustom.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

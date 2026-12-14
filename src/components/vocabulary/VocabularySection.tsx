import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Heart,
  Layers,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import type { VocabCategoryId } from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { PersonalVocabManager } from './PersonalVocabManager';

type VocabTabMode = 'explorer' | 'personal';
type StatusFilter = 'all' | 'learned' | 'unlearned' | 'favorites' | 'need-practice';
type SortOption = 'default' | 'az' | 'za' | 'unlearned-first' | 'level';

const LEVEL_RANK = { Beginner: 1, Intermediate: 2, Advanced: 3 };

export const VocabularySection: React.FC = () => {
  const {
    state,
    targetVocab,
    learnedCountForTarget,
    isWordLearned,
    isWordFavorite,
    isWordNeedPractice,
    toggleLearnedWord,
    toggleFavoriteWord,
    openPracticeSection,
    speak,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();

  const [mode, setMode] = useState<VocabTabMode>('explorer');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<VocabCategoryId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const categoryProgress = useMemo(() => {
    return VOCAB_CATEGORIES.map((cat) => {
      const items = targetVocab.filter((v) => v.category === cat.id);
      const learned = items.filter((v) => isWordLearned(v.id)).length;
      const pct = items.length > 0 ? Math.round((learned / items.length) * 100) : 0;
      return {
        ...cat,
        total: items.length,
        learned,
        pct,
      };
    });
  }, [targetVocab, isWordLearned]);

  const filteredVocab = useMemo(() => {
    let list = targetVocab;

    if (categoryFilter !== 'all') {
      list = list.filter((item) => item.category === categoryFilter);
    }

    if (statusFilter === 'learned') {
      list = list.filter((item) => isWordLearned(item.id));
    } else if (statusFilter === 'unlearned') {
      list = list.filter((item) => !isWordLearned(item.id));
    } else if (statusFilter === 'favorites') {
      list = list.filter((item) => isWordFavorite(item.id));
    } else if (statusFilter === 'need-practice') {
      list = list.filter((item) => isWordNeedPractice(item.id));
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (item) =>
          item.word.toLowerCase().includes(q) ||
          item.meaning.toLowerCase().includes(q) ||
          item.phonetic.toLowerCase().includes(q) ||
          item.sentence.toLowerCase().includes(q) ||
          item.sentenceTranslation.toLowerCase().includes(q)
      );
    }

    const copy = [...list];
    if (sortBy === 'az') {
      copy.sort((a, b) => a.word.localeCompare(b.word));
    } else if (sortBy === 'za') {
      copy.sort((a, b) => b.word.localeCompare(a.word));
    } else if (sortBy === 'unlearned-first') {
      copy.sort((a, b) => Number(isWordLearned(a.id)) - Number(isWordLearned(b.id)));
    } else if (sortBy === 'level') {
      copy.sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]);
    }

    return copy;
  }, [
    targetVocab,
    categoryFilter,
    statusFilter,
    searchQuery,
    sortBy,
    isWordLearned,
    isWordFavorite,
    isWordNeedPractice,
  ]);

  return (
    <div className="space-y-6">
      {/* Header + Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
            {targetLang.name} Vocabulary
          </h1>
          <p className="text-sm text-muted mt-0.5">
            {learnedCountForTarget} of {targetVocab.length} words mastered across 8 real-life categories
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-card border border-theme self-start">
          <button
            type="button"
            onClick={() => setMode('explorer')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'explorer' ? 'bg-[#58CC02] text-white shadow-xs' : 'text-muted hover:text-main'
            }`}
          >
            Explorer ({targetVocab.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('personal')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'personal' ? 'bg-[#58CC02] text-white shadow-xs' : 'text-muted hover:text-main'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Favorites & Personal Lists
          </button>
        </div>
      </div>

      {mode === 'personal' ? (
        <PersonalVocabManager />
      ) : (
        <>
          {/* Category Progress Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categoryProgress.map((cat) => {
              const active = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setCategoryFilter((prev) => (prev === cat.id ? 'all' : cat.id))
                  }
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#58CC02] bg-soft-green/40 ring-2 ring-[#58CC02]/25'
                      : 'border-theme bg-card hover:bg-elevated'
                  }`}
                >
                  <div className="text-xs font-bold text-main line-clamp-1">
                    {cat.label}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted mt-1.5">
                    <span>
                      {cat.learned}/{cat.total} learned
                    </span>
                    <span className="font-bold text-[#46A302] dark:text-[#58CC02]">
                      {cat.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-elevated mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
                      style={{ width: `${cat.pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Search, Filter & Sort Controls */}
          <Card padding="sm" className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="relative md:col-span-5">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search word, meaning, phonetic, or sentence..."
                  aria-label="Search vocabulary"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-app border border-theme text-sm text-main placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value as VocabCategoryId | 'all')
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                >
                  <option value="all">All Categories</option>
                  {VOCAB_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                >
                  <option value="all">All Status</option>
                  <option value="unlearned">Unlearned</option>
                  <option value="learned">Learned</option>
                  <option value="favorites">Favorites</option>
                  <option value="need-practice">Need Practice</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Sort vocabulary"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                >
                  <option value="default">Sort: Default</option>
                  <option value="az">Sort: A → Z</option>
                  <option value="za">Sort: Z → A</option>
                  <option value="unlearned-first">Unlearned First</option>
                  <option value="level">By Level</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted pt-1">
              <span>
                Showing <strong className="text-main">{filteredVocab.length}</strong> entries
              </span>
              <div className="flex items-center gap-2">
                {(categoryFilter !== 'all' || statusFilter !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('all');
                      setStatusFilter('all');
                      setSearchQuery('');
                    }}
                    className="text-xs font-bold text-[#46A302] dark:text-[#58CC02] hover:underline cursor-pointer"
                  >
                    Clear Filters
                  </button>
                )}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    openPracticeSection(
                      'flashcards',
                      categoryFilter === 'all'
                        ? { source: 'all' }
                        : { source: 'category', category: categoryFilter }
                    )
                  }
                >
                  <Layers className="w-3.5 h-3.5" />
                  Practice {categoryFilter === 'all' ? 'All' : 'Category'} in Flashcards
                </Button>
              </div>
            </div>
          </Card>

          {/* Vocabulary Cards Grid */}
          {filteredVocab.length === 0 ? (
            <Card className="text-center py-12 space-y-2">
              <div className="text-base font-bold text-main">No matching words found</div>
              <p className="text-xs text-muted">
                Try clearing your search or choosing a different category filter.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVocab.map((item) => {
                const learned = isWordLearned(item.id);
                const fav = isWordFavorite(item.id);
                const needPractice = isWordNeedPractice(item.id);
                const categoryName =
                  VOCAB_CATEGORIES.find((c) => c.id === item.category)?.label ??
                  item.category;

                return (
                  <Card
                    key={item.id}
                    className={`flex flex-col justify-between space-y-3 transition-all ${
                      learned ? 'border-[#58CC02]/45' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-elevated border border-theme text-[10px] font-bold text-muted">
                              {categoryName}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-elevated text-[10px] font-semibold text-muted">
                              {item.level}
                            </span>
                            {needPractice && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                                Need Practice
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-display font-extrabold text-main">
                            {item.word}
                          </h3>
                          {state.settings.showPhonetics && item.phonetic && (
                            <p className="text-xs text-muted font-mono mt-0.5">
                              {item.phonetic}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => speak(item.word)}
                            aria-label={`Play pronunciation for ${item.word}`}
                            title="Play word pronunciation"
                            className="p-2.5 rounded-xl bg-elevated border border-theme text-[#46A302] dark:text-[#58CC02] hover:bg-soft-green/50 transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFavoriteWord(item.id)}
                            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                            title={fav ? 'Remove from favorites' : 'Add to favorites'}
                            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                              fav
                                ? 'bg-rose-500/10 border-rose-500/40 text-rose-500'
                                : 'bg-elevated border-theme text-muted hover:text-main'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>

                      <div className="text-base font-bold text-[#46A302] dark:text-[#58CC02] mt-2">
                        {item.meaning}
                      </div>

                      <div className="mt-3 p-3 rounded-xl bg-app border border-theme flex items-start justify-between gap-2">
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs font-medium text-main leading-relaxed">
                            {item.sentence}
                          </p>
                          <p className="text-xs text-muted leading-relaxed">
                            {item.sentenceTranslation}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speak(item.sentence)}
                          aria-label={`Play example sentence for ${item.word}`}
                          title="Play example sentence"
                          className="p-1.5 rounded-lg text-muted hover:text-[#58CC02] hover:bg-elevated transition-colors shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-theme">
                      <Button
                        variant={learned ? 'secondary' : 'primary'}
                        size="sm"
                        onClick={() => toggleLearnedWord(item.id)}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {learned ? 'Learned' : 'Mark as Learned'}
                      </Button>

                      {!learned && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-muted">
                          <Sparkles className="w-3 h-3 text-[#58CC02]" />
                          +5 XP
                        </span>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

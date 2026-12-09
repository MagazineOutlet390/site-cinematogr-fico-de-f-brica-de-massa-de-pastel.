import React, { useMemo, useState } from 'react';
import { Flame, Plus, Search, Sparkles, X } from 'lucide-react';
import {
  MenuCategory,
  MenuCategoryId,
  MenuItem,
} from '../types/delivery';
import { formatCentsBRL } from '../utils/currency';
import { trackDeliveryEvent } from '../../../utils/analytics';

interface MenuCatalogSectionProps {
  categories: MenuCategory[];
  items: MenuItem[];
  demoMode: boolean;
  onSelectItem: (item: MenuItem) => void;
}

export const MenuCatalogSection: React.FC<MenuCatalogSectionProps> = ({
  categories,
  items,
  demoMode,
  onSelectItem,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) {
        return false;
      }
      if (onlyAvailable && !item.available) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = `${item.name} ${item.description}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [items, activeCategory, onlyAvailable, normalizedQuery]);

  const groupedCategories = useMemo(() => {
    const targetCategories =
      activeCategory === 'all'
        ? categories
        : categories.filter((c) => c.id === activeCategory);

    return targetCategories
      .map((cat) => ({
        category: cat,
        catItems: filteredItems.filter((i) => i.categoryId === cat.id),
      }))
      .filter((group) => group.catItems.length > 0);
  }, [categories, activeCategory, filteredItems]);

  const handleCategoryClick = (catId: MenuCategoryId | 'all') => {
    setActiveCategory(catId);
    trackDeliveryEvent('view_item_list', {
      item_list_name: catId,
      demo_mode: demoMode,
    });
  };

  const handleOpenProduct = (item: MenuItem) => {
    trackDeliveryEvent('select_item', {
      demo_mode: demoMode,
      items: [
        {
          item_id: item.id,
          item_name: item.name,
          item_category: item.categoryId,
          price: item.priceCents / 100,
        },
      ],
    });
    onSelectItem(item);
  };

  return (
    <section
      id="cardapio"
      aria-labelledby="cardapio-heading"
      className="bg-[#F9F8F6] text-[#141210]"
    >
      {/* Sticky Search + Horizontal Category Navigation */}
      <div className="sticky top-[64px] sm:top-[64px] z-20 border-b border-[#141210]/10 bg-[#F9F8F6]/96 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="relative flex-1">
              <label htmlFor="menu-search-input" className="sr-only">
                Buscar produto no cardápio
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5752]"
                aria-hidden="true"
              />
              <input
                id="menu-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar pastel, pão de queijo ou bebida..."
                className="min-h-[42px] w-full rounded-lg border border-[#141210]/15 bg-white pl-9 pr-9 py-2 text-sm text-[#141210] placeholder:text-[#5C5752]/70 focus:border-[#E21C21] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5C5752] hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyAvailable((prev) => !prev)}
              aria-pressed={onlyAvailable}
              className={`inline-flex min-h-[42px] items-center justify-center rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                onlyAvailable
                  ? 'border-[#E21C21] bg-[#E21C21]/10 text-[#E21C21]'
                  : 'border-[#141210]/15 bg-white text-[#5C5752] hover:border-[#141210]/30'
              }`}
            >
              Somente disponíveis
            </button>
          </div>

          {/* Horizontal Scrollable Category Tabs */}
          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleCategoryClick('all')}
              className={`min-h-[38px] shrink-0 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#141210] text-white'
                  : 'border border-[#141210]/12 bg-white text-[#5C5752] hover:text-[#141210]'
              }`}
            >
              Todos
            </button>
            {categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`min-h-[38px] shrink-0 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#141210] text-white'
                      : 'border border-[#141210]/12 bg-white text-[#5C5752] hover:text-[#141210]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="cardapio-heading"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#141210]"
          >
            Cardápio Digital
          </h2>
          {demoMode && (
            <span className="font-mono text-[11px] text-[#5C5752]">
              Valores e itens ilustrativos para demonstração
            </span>
          )}
        </div>

        {groupedCategories.length === 0 ? (
          <div className="rounded-xl border border-[#141210]/10 bg-white p-8 text-center space-y-3">
            <p className="text-base font-medium text-[#141210]">
              Nenhum item encontrado com os filtros atuais.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setOnlyAvailable(false);
              }}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#141210] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E21C21] transition-colors cursor-pointer"
            >
              Limpar filtros do cardápio
            </button>
          </div>
        ) : (
          groupedCategories.map(({ category, catItems }) => (
            <section
              key={category.id}
              aria-labelledby={`cat-${category.id}`}
              className="space-y-4"
            >
              <div className="border-b border-[#141210]/10 pb-2.5">
                <h3
                  id={`cat-${category.id}`}
                  className="font-editorial text-xl sm:text-2xl font-semibold text-[#141210]"
                >
                  {category.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5752]">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {catItems.map((item) => {
                  const unavailable = !item.available;
                  return (
                    <article
                      key={item.id}
                      className={`group flex flex-row md:flex-col justify-between overflow-hidden rounded-xl border bg-white transition-all duration-150 ${
                        unavailable
                          ? 'border-[#141210]/10 opacity-70'
                          : 'border-[#141210]/12 hover:border-[#E21C21]/45 hover:shadow-md'
                      }`}
                    >
                      {/* Square Food Image */}
                      <div className="relative w-28 sm:w-32 md:w-full shrink-0 aspect-square md:aspect-[4/3] overflow-hidden bg-[#141210]">
                        <img
                          src={item.imageUrl}
                          width={item.imageWidth}
                          height={item.imageHeight}
                          alt={`${item.name} — Pastelaria Sabor dos Corações`}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            unavailable ? 'grayscale' : 'group-hover:scale-[1.03]'
                          }`}
                        />

                        {item.featured && !unavailable && (
                          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-[#090807]/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#E2C607] backdrop-blur-xs">
                            <Flame className="h-3 w-3 text-[#E21C21]" aria-hidden="true" />
                            <span>Destaque</span>
                          </span>
                        )}

                        {unavailable && (
                          <span className="absolute inset-x-0 bottom-0 bg-[#090807]/85 px-2 py-1 text-center font-mono text-[10px] font-semibold text-white">
                            Indisponível
                          </span>
                        )}
                      </div>

                      {/* Details & Add Action */}
                      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4 gap-3">
                        <div className="space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-semibold text-sm sm:text-base leading-snug text-[#141210]">
                              {item.name}
                            </h4>
                            {item.customizationGroups.length > 0 && !unavailable && (
                              <Sparkles
                                className="h-3.5 w-3.5 shrink-0 text-[#E21C21]/75 mt-1"
                                aria-label="Permite personalização"
                              />
                            )}
                          </div>
                          <p className="text-xs leading-relaxed text-[#5C5752] line-clamp-2 sm:line-clamp-3">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#141210]/8">
                          <div>
                            <span className="block font-mono text-sm sm:text-base font-bold text-[#141210] tabular-nums">
                              {formatCentsBRL(item.priceCents)}
                            </span>
                            {item.isDemoItem && (
                              <span className="block text-[10px] text-[#5C5752]">
                                valor ilustrativo
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={unavailable}
                            onClick={() => handleOpenProduct(item)}
                            className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              unavailable
                                ? 'bg-[#EAE8E4] text-[#5C5752] cursor-not-allowed'
                                : 'bg-[#E21C21] text-white hover:bg-[#C4151A] active:scale-[0.97] cursor-pointer'
                            }`}
                          >
                            {unavailable ? (
                              <span>Indisponível</span>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Adicionar</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>
    </section>
  );
};

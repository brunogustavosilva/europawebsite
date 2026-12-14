import { PresenceList } from '../components/PresenceList.jsx';
import { useState } from 'react';
import { categories } from '../data/site.js';
import { normalize } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import { EquipmentCard } from '../components/EquipmentCard.jsx';

export function Catalog() {
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState(() =>
    new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search).get(
      'categoria',
    ) === 'kits'
      ? ['kits']
      : [],
  );
  const [announcement, setAnnouncement] = useState('');
  const { changeQuantity, equipamentos, catalogStatus } = useCart();

  const matches = equipamentos
    .map((equipment) => {
      const search = normalize(query);
      const score = !search
        ? 1
        : normalize(equipment.nome).includes(search)
          ? 3
          : normalize(equipment.ideal).includes(search)
            ? 2
            : normalize(equipment.descricao).includes(search)
              ? 1
              : 0;

      return { equipment, score };
    })
    .filter(
      ({ equipment, score }) =>
        score > 0 &&
        (!equipment.is_kit || selectedCategories.includes('kits')) &&
        (selectedCategories.length === 0 ||
          selectedCategories.some((category) => equipment.categorias.includes(category))),
    )
    .sort((a, b) => {
      const groupOrder = (name) => {
        const value = normalize(name);
        if (/caixa de som/.test(value)) return 0;
        if (/mesa de som/.test(value)) return 1;
        if (/microfone/.test(value)) return 2;
        if (/pedestal/.test(value)) return 3;
        if (/tripe.*caixa|tripe para caixa/.test(value)) return 4;
        if (/projetor/.test(value)) return 5;
        if (/tela/.test(value)) return 6;
        if (/tripe grande/.test(value)) return 7;
        if (/varal de luz/.test(value)) return 8;
        if (/refletor/.test(value)) return 9;
        if (/cortina.*black.?out/.test(value)) return 10;
        if (/globo espelhado/.test(value)) return 11;
        if (/cabo|extensao/.test(value)) return 99;
        return 12;
      };
      const groupDiff = groupOrder(a.equipment.nome) - groupOrder(b.equipment.nome);
      if (groupDiff) return groupDiff;
      return normalize(a.equipment.nome).localeCompare(normalize(b.equipment.nome), 'pt-BR');
    });

  function toggleCategory(value) {
    setSelectedCategories((current) =>
      current.includes(value)
        ? current.filter((category) => category !== value)
        : [...current, value],
    );
  }

  function addItem(equipment) {
    changeQuantity(equipment.id, 1);
    setAnnouncement(`${equipment.nome} adicionado ao carrinho.`);
  }

  return (
    <main className="section catalog-main" id="main-content">
      <div className="catalog-intro">
        <p className="eyebrow">SEU PRÓXIMO EVENTO COMEÇA AQUI</p>
        <h1>
          Encontre a iluminação
          <br />
          <span>ideal para sua festa.</span>
        </h1>
        <p className="muted">Veja os efeitos, escolha seus favoritos e monte sua locação.</p>
      </div>
      <section className="catalog-tools" aria-label="Busca de equipamentos">
        <label className="search-field">
          <span className="sr-only">Buscar equipamentos</span>
          <input
            type="search"
            placeholder="Busque por equipamento, efeito ou ocasião..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </section>
      <fieldset className="category-filters">
        <legend className="sr-only">Categorias</legend>
        {categories.map((category) => (
          <label
            className={`filter-chip ${category.value === 'kits' ? 'filter-chip--kits' : ''}`}
            key={category.value}
          >
            <input
              type="radio"
              name="catalog-category"
              checked={selectedCategories.includes(category.value)}
              onChange={() => toggleCategory(category.value)}
            />
            <span>{category.label}</span>
            {category.value === 'kits' && (
              <i className="kits-flame" aria-hidden="true">
                🔥
              </i>
            )}
          </label>
        ))}
      </fieldset>
      <p className="catalog-count muted" aria-live="polite">
        {catalogStatus === 'loading'
          ? 'Carregando equipamentos…'
          : catalogStatus === 'error'
            ? 'Não foi possível carregar o catálogo. Recarregue a página para tentar novamente.'
            : `${matches.length} ${matches.length === 1 ? 'equipamento encontrado' : 'equipamentos encontrados'}`}
      </p>
      <section className="equipment-grid" aria-label="Equipamentos disponíveis">
        <PresenceList
          items={matches}
          getKey={({ equipment }) => equipment.id}
          animationKey={JSON.stringify([query, selectedCategories])}
        >
          {({ equipment }) => <EquipmentCard equipment={equipment} onAdd={addItem} />}
        </PresenceList>
      </section>
      {catalogStatus === 'ready' && !matches.length && (
        <p className="empty-state">
          Nenhum equipamento encontrado. Tente outro termo ou categoria.
        </p>
      )}
      <p className="status-message" role="status">
        {announcement}
      </p>
    </main>
  );
}

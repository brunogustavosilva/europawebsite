import { useRef, useState } from 'react';
import { money } from '../utils/format.js';
import { Button } from './Button.jsx';
import logo from '../assets/logo-euro-l.svg';

let activePreview = null;

export function EquipmentCard({ equipment, onAdd }) {
  const [wave, setWave] = useState(0);
  const videoRef = useRef(null);
  const [preview, setPreview] = useState(false);

  async function togglePreview() {
    const video = videoRef.current;
    if (!video) return;

    if (preview) {
      video.pause();
      setPreview(false);
    } else {
      try {
        if (activePreview && activePreview !== video) activePreview.pause();
        await video.play();
        activePreview = video;
        setPreview(true);
      } catch {
        setPreview(false);
      }
    }
  }

  return (
    <article className="equipment-card">
      <div className="equipment-media">
        {equipment.high_demand && <span className="high-demand-badge">🔥 Popular</span>}
        <img
          src={equipment.imagem || logo}
          alt={equipment.nome}
          loading="lazy"
          onError={(event) => {
            if (!event.currentTarget.src.endsWith(logo)) event.currentTarget.src = logo;
          }}
        />
        {equipment.video && (
          <>
            <video
              ref={videoRef}
              src={equipment.video}
              muted
              loop
              playsInline
              preload="none"
              className="equipment-preview"
              data-visible={preview}
              onPause={() => setPreview(false)}
            />
            <button
              className="preview-button"
              onClick={togglePreview}
              aria-pressed={preview}
              aria-label={`${preview ? 'Pausar' : 'Ver'} vídeo de ${equipment.nome}`}
            >
              {preview ? 'Ⅱ Pausar' : '▷ Ver efeito'}
            </button>
          </>
        )}
      </div>
      <div className="equipment-details">
        <p className="eyebrow">{equipment.is_kit ? `Kit · ${equipment.ideal}` : equipment.ideal}</p>
        <h2>{equipment.nome}</h2>
        <p className="muted">{equipment.descricao}</p>
        <div className="equipment-footer">
          <p>
            {equipment.is_kit && equipment.full_price > equipment.preco && (
              <del className="kit-full-price" aria-label="Valor sem desconto">
                {money(equipment.full_price)}
              </del>
            )}
            <strong>{money(equipment.preco)}</strong>
            <small> / {equipment.periodo}</small>
          </p>
          <Button
            className="rent-button"
            onClick={() => {
              setWave((value) => value + 1);
              onAdd(equipment);
            }}
            aria-label={`Alugar ${equipment.nome}`}
          >
            {wave > 0 && <span key={wave} className="rent-wave" aria-hidden="true" />}
            Adicionar ao carrinho +
          </Button>
        </div>
      </div>
    </article>
  );
}

import { useMemo, useState } from 'react';
import { Check, ChevronRight, MapPin, Minus, Phone, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU, Dish, PriceOption } from './data/menuData';

const WHATSAPP = '51996625549';
const DISPLAY_PHONE = '996 625 549';

interface CartItem {
  id: string;
  name: string;
  option: string;
  price: number;
  quantity: number;
}

const money = (value: number) => `S/ ${value.toFixed(2)}`;

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [addedId, setAddedId] = useState('');

  const itemCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  const filteredMenu = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('es');
    if (!query) return MENU;
    return MENU.map(category => ({
      ...category,
      items: category.items.filter(item => item.name.toLocaleLowerCase('es').includes(query)),
    })).filter(category => category.items.length);
  }, [search]);

  const addItem = (dish: Dish, option: PriceOption) => {
    const id = `${dish.name}-${option.label}-${option.price}`;
    setCart(current => {
      const existing = current.find(item => item.id === id);
      if (existing) return current.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { id, name: dish.name, option: option.label, price: option.price, quantity: 1 }];
    });
    setAddedId(id);
    window.setTimeout(() => setAddedId(current => current === id ? '' : current), 900);
  };

  const changeQuantity = (id: string, delta: number) => {
    setCart(current => current
      .map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter(item => item.quantity > 0));
  };

  const sendOrder = () => {
    const lines = cart.map(item =>
      `• ${item.quantity} x ${item.name} — ${item.option} (${money(item.price)} c/u) = ${money(item.price * item.quantity)}`
    );
    const message = [
      'Hola *La Pankita Verde*, deseo realizar el siguiente pedido:',
      '',
      ...lines,
      '',
      `*TOTAL: ${money(total)}*`,
      '',
      'Nombre:',
      'Dirección o referencia:',
      'Forma de pago:',
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Ir al inicio">
          <img src="/brand/wordmark.png" alt="La Pankita Verde" className="wordmark" />
        </button>
        <button className="cart-icon" onClick={() => setCartOpen(true)} aria-label={`Ver pedido, ${itemCount} productos`}>
          <ShoppingBag size={21} />
          {itemCount > 0 && <span>{itemCount}</span>}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="leaf leaf-one" />
          <div className="leaf leaf-two" />
          <div className="hero-copy">
            <p className="kicker">Cevichería · Restaurante</p>
            <h1>Sazón piurana,<br /><em>fresca y criolla.</em></h1>
            <p className="hero-text">El sabor del norte servido con cariño. Elige tus platos, arma tu pedido y envíalo directo por WhatsApp.</p>
            <div className="hero-actions">
              <button className="primary-action" onClick={() => scrollTo('menu')}>Ver la carta <ChevronRight size={18} /></button>
              <a className="phone-action" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><Phone size={17} /> {DISPLAY_PHONE}</a>
            </div>
          </div>
          <div className="logo-stage">
            <div className="sun-disc" />
            <img src="/brand/logo.png" alt="Logo de La Pankita Verde" className="main-logo" />
            <span className="since">Piura · Perú</span>
          </div>
        </section>

        <section className="quick-info">
          <div><span>01</span><p><strong>Elige</strong> tu plato y presentación</p></div>
          <div><span>02</span><p><strong>Revisa</strong> el resumen del pedido</p></div>
          <div><span>03</span><p><strong>Envía</strong> todo por WhatsApp</p></div>
        </section>

        <section id="menu" className="menu-section">
          <div className="menu-heading">
            <div>
              <p className="kicker">Nuestra carta</p>
              <h2>¿Qué se te antoja hoy?</h2>
            </div>
            <label className="search-box">
              <Search size={18} />
              <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar un plato" aria-label="Buscar un plato" />
              {search && <button onClick={() => setSearch('')} aria-label="Limpiar búsqueda"><X size={16} /></button>}
            </label>
          </div>

          {!search && (
            <nav className="category-nav" aria-label="Categorías del menú">
              {MENU.map(category => <button key={category.id} onClick={() => scrollTo(`category-${category.id}`)}>{category.name}</button>)}
            </nav>
          )}

          {filteredMenu.length === 0 && <div className="empty-search">No encontramos platos con “{search}”.</div>}

          {filteredMenu.map(category => (
            <section key={category.id} id={`category-${category.id}`} className="category-section">
              <div className="category-title">
                <div><span>{category.eyebrow}</span><h3>{category.name}</h3></div>
                <p>{category.items.length} {category.items.length === 1 ? 'opción' : 'opciones'}</p>
              </div>
              <div className="dish-grid">
                {category.items.map(dish => <DishCard key={`${category.id}-${dish.name}`} dish={dish} addedId={addedId} onAdd={addItem} />)}
              </div>
            </section>
          ))}
        </section>

        <section className="visit-card">
          <div>
            <p className="kicker">Visítanos en Piura</p>
            <h2>Comida hecha para compartir.</h2>
            <p><MapPin size={17} /> Urb. Piura, Jr. López Albújar N.º 154</p>
          </div>
          <img src="/brand/wordmark.png" alt="La Pankita Verde" />
        </section>
      </main>

      <footer>
        <img src="/brand/wordmark.png" alt="La Pankita Verde" />
        <p>Cevichería · Restaurante</p>
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Pedidos: {DISPLAY_PHONE}</a>
      </footer>

      <AnimatePresence>
        {itemCount > 0 && !cartOpen && (
          <motion.button className="floating-cart" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} onClick={() => setCartOpen(true)}>
            <span className="floating-count"><ShoppingBag size={19} /> {itemCount}</span>
            <span>Ver mi pedido</span>
            <strong>{money(total)}</strong>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <motion.div className="cart-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setCartOpen(false)}>
            <motion.aside className="cart-panel" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }} onMouseDown={event => event.stopPropagation()}>
              <div className="cart-head"><div><p>Resumen</p><h2>Mi pedido</h2></div><button onClick={() => setCartOpen(false)} aria-label="Cerrar"><X /></button></div>
              {cart.length === 0 ? (
                <div className="empty-cart"><ShoppingBag size={34} /><h3>Tu pedido está vacío</h3><p>Agrega algo rico de nuestra carta.</p><button onClick={() => setCartOpen(false)}>Explorar la carta</button></div>
              ) : (
                <>
                  <div className="cart-list">
                    {cart.map(item => (
                      <div className="cart-row" key={item.id}>
                        <div><h3>{item.name}</h3><p>{item.option} · {money(item.price)}</p></div>
                        <div className="quantity"><button onClick={() => changeQuantity(item.id, -1)}><Minus size={15} /></button><strong>{item.quantity}</strong><button onClick={() => changeQuantity(item.id, 1)}><Plus size={15} /></button></div>
                        <strong className="line-total">{money(item.price * item.quantity)}</strong>
                        <button className="remove" onClick={() => changeQuantity(item.id, -item.quantity)} aria-label={`Eliminar ${item.name}`}><Trash2 size={17} /></button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total"><span>Total estimado</span><strong>{money(total)}</strong></div>
                  <p className="cart-note">El restaurante confirmará disponibilidad, tiempo de entrega y costo de envío por WhatsApp.</p>
                  <button className="whatsapp-button" onClick={sendOrder}>Enviar pedido por WhatsApp <ChevronRight size={19} /></button>
                </>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DishCard({ dish, addedId, onAdd }: { key?: string; dish: Dish; addedId: string; onAdd: (dish: Dish, option: PriceOption) => void }) {
  return (
    <article className="dish-card">
      <div className="image-placeholder" role="img" aria-label={`Espacio para imagen referencial de ${dish.name}`}>
        <div className="placeholder-mark"><span>LPV</span></div>
        <p>Aquí va imagen</p><strong>referencial</strong>
      </div>
      <div className="dish-content">
        <h4>{dish.name}</h4>
        <p className="dish-caption">Preparado al momento con el sabor de la casa.</p>
        <div className={`price-options ${dish.options.length === 1 ? 'single-option' : ''}`}>
          {dish.options.map(option => {
            const id = `${dish.name}-${option.label}-${option.price}`;
            const justAdded = addedId === id;
            return (
              <button key={id} onClick={() => onAdd(dish, option)} className={justAdded ? 'added' : ''}>
                <span>{option.label}</span><strong>{money(option.price)}</strong>{justAdded ? <Check size={16} /> : <Plus size={16} />}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}


import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ShoppingBag,
  Search,
  Menu,
  Heart,
  Star,
  PawPrint,
  ArrowRight,
  Plus,
  Minus,
  X,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const products = [
  {
    id: 1,
    name: "Ração Premium para Cães",
    category: "Cães",
    price: 89.9,
    oldPrice: 109.9,
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=700",
    tag: "MAIS VENDIDO",
  },
  {
    id: 2,
    name: "Caminha Confortável",
    category: "Cães",
    price: 129.9,
    oldPrice: null,
    image:
      "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=700",
    tag: "CONFORTO",
  },
  {
    id: 3,
    name: "Brinquedo para Gatos",
    category: "Gatos",
    price: 29.9,
    oldPrice: null,
    image:
      "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=700",
    tag: "DIVERSÃO",
  },
  {
    id: 4,
    name: "Kit de Higiene Pet",
    category: "Acessórios",
    price: 49.9,
    oldPrice: 59.9,
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=700",
    tag: "OFERTA",
  },
  {
    id: 5,
    name: "Coleira Ajustável",
    category: "Acessórios",
    price: 39.9,
    oldPrice: null,
    image:
      "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=700",
    tag: "NOVO",
  },
  {
    id: 6,
    name: "Ração Especial para Gatos",
    category: "Gatos",
    price: 74.9,
    oldPrice: null,
    image:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=700",
    tag: "QUALIDADE",
  },
];

const categories = [
  { name: "Todos", emoji: "🐾" },
  { name: "Cães", emoji: "🐶" },
  { name: "Gatos", emoji: "🐱" },
  { name: "Acessórios", emoji: "🎾" },
];

function Index() {
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "Todos" || product.category === category) &&
          product.name.toLowerCase().includes(search.toLowerCase())
      ),
    [category, search]
  );

  const cartProducts = products.filter((product) =>
    cart.includes(product.id)
  );

  const total = cartProducts.reduce(
    (sum, product) => sum + product.price,
    0
  );

  function addToCart(id: number) {
    setCart((current) => [...current, id]);
  }

  function removeFromCart(id: number) {
    setCart((current) => {
      const index = current.indexOf(id);
      if (index === -1) return current;
      return current.filter((_, i) => i !== index);
    });
  }

  return (
    <main className="petshop">
      <div className="topbar">
        <p>🐾 Amor, cuidado e carinho em cada detalhe!</p>
        <span>Frete grátis acima de R$ 199</span>
      </div>

      <header className="pet-header">
        <a href="#" className="brand">
          <span className="brand-icon"><PawPrint size={27} /></span>
          <span>Pata <b>&</b> Cia<span className="brand-dot">.</span></span>
        </a>

        <nav className={mobileMenu ? "nav-links nav-open" : "nav-links"}>
          <a href="#inicio" onClick={() => setMobileMenu(false)}>Início</a>
          <a href="#produtos" onClick={() => setMobileMenu(false)}>Produtos</a>
          <a href="#sobre" onClick={() => setMobileMenu(false)}>Sobre nós</a>
          <a href="#contato" onClick={() => setMobileMenu(false)}>Contato</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Abrir menu"
          >
            <Menu />
          </button>
          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={19} />
            <span>Carrinho</span>
            <b>{cart.length}</b>
          </button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow">🐾 SEU PET MERECE O MELHOR</span>
          <h1>
            Mais carinho.
            <br />
            Mais cuidado.
            <br />
            <span>Mais felicidade!</span>
          </h1>
          <p>
            Tudo o que seu melhor amigo precisa para viver
            uma vida cheia de amor, saúde e diversão.
          </p>
          <a href="#produtos" className="primary-button">
            Explorar produtos <ArrowRight size={18} />
          </a>
          <div className="hero-rating">
            <div className="rating-stars">★★★★★</div>
            <span>Amor de verdade para seu pet!</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1100"
            alt="Cachorro feliz"
          />
          <div className="floating-card">
            <span>❤️</span>
            <div>
              <strong>Seu pet feliz</strong>
              <small>É nossa maior alegria!</small>
            </div>
          </div>
        </div>
        <div className="hero-decoration">🐾</div>
      </section>

      <section className="benefits">
        <div className="benefit">
          <Truck />
          <div><strong>Entrega rápida</strong><span>Receba em casa</span></div>
        </div>
        <div className="benefit">
          <ShieldCheck />
          <div><strong>Compra segura</strong><span>Seus dados protegidos</span></div>
        </div>
        <div className="benefit">
          <Heart />
          <div><strong>Amor pelos pets</strong><span>Qualidade em primeiro lugar</span></div>
        </div>
        <div className="benefit">
          <Headphones />
          <div><strong>Atendimento</strong><span>Estamos aqui para ajudar</span></div>
        </div>
      </section>

      <section className="products-section" id="produtos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NOSSA LOJA</span>
            <h2>Encontre o melhor para <span>seu pet</span></h2>
            <p>Produtos escolhidos com muito carinho.</p>
          </div>
          <label className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar produtos..."
            />
          </label>
        </div>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item.name}
              className={category === item.name ? "category active" : "category"}
              onClick={() => setCategory(item.name)}
            >
              <span>{item.emoji}</span> {item.name}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">{product.tag}</span>
                <button className="favorite" aria-label="Favoritar produto">
                  <Heart size={18} />
                </button>
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="product-rating">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <small>(12 avaliações)</small>
                </div>
                <div className="product-bottom">
                  <div className="price">
                    {product.oldPrice && (
                      <del>
                        R$ {product.oldPrice.toFixed(2).replace(".", ",")}
                      </del>
                    )}
                    <strong>
                      R$ {product.price.toFixed(2).replace(".", ",")}
                    </strong>
                  </div>
                  <button
                    className="add-button"
                    onClick={() => addToCart(product.id)}
                    aria-label={`Adicionar ${product.name} ao carrinho`}
                  >
                    <Plus size={19} />
                  </button>
                </div>
              </div>
            </article>
          ))}
          {filteredProducts.length === 0 && (
            <p className="empty-products">Nenhum produto encontrado.</p>
          )}
        </div>
      </section>

      <section className="about-section" id="sobre">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1551717743-49959800b1f6?w=900"
            alt="Cachorro brincando"
          />
        </div>
        <div className="about-content">
          <span className="eyebrow">QUEM SOMOS</span>
          <h2>Feitos de amor por quem tem <span>quatro patas.</span></h2>
          <p>
            Na Pata & Cia, acreditamos que os pets são parte da família.
            Por isso, selecionamos produtos que proporcionam conforto,
            saúde e momentos especiais para os melhores amigos.
          </p>
          <a href="#contato" className="primary-button">
            Conheça nossa loja <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="testimonial">
        <span className="eyebrow">QUEM AMA, RECOMENDA</span>
        <div className="testimonial-stars">★★★★★</div>
        <h2>"Meu pet merece tudo isso!"</h2>
        <p>
          Produtos incríveis, atendimento atencioso e muito carinho.
          Minha experiência foi maravilhosa!
        </p>
        <strong>Cliente Pata & Cia 🐾</strong>
      </section>

      <footer className="pet-footer" id="contato">
        <div className="footer-main">
          <div>
            <a href="#" className="brand footer-brand">
              <span className="brand-icon"><PawPrint size={25} /></span>
              <span>Pata <b>&</b> Cia<span className="brand-dot">.</span></span>
            </a>
            <p>Todo amor do mundo merece quatro patas.</p>
          </div>
          <div>
            <h4>Links rápidos</h4>
            <a href="#inicio">Início</a>
            <a href="#produtos">Produtos</a>
            <a href="#sobre">Sobre nós</a>
          </div>
          <div>
            <h4>Atendimento</h4>
            <a href="mailto:contato@pataecia.com">contato@pataecia.com</a>
            <span>Segunda a sábado</span>
            <span>08h às 18h</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Pata & Cia. Todos os direitos reservados.</span>
          <span>Feito com ❤️ para os pets.</span>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-heading">
              <h2>Seu carrinho 🐾</h2>
              <button onClick={() => setCartOpen(false)} aria-label="Fechar">
                <X />
              </button>
            </div>

            {cartProducts.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={48} />
                <h3>Seu carrinho está vazio</h3>
                <p>Que tal escolher algo especial para seu pet?</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartProducts.map((product) => (
                    <div className="cart-item" key={product.id}>
                      <img src={product.image} alt={product.name} />
                      <div>
                        <strong>{product.name}</strong>
                        <span>R$ {product.price.toFixed(2).replace(".", ",")}</span>
                        <div className="quantity">
                          <button onClick={() => removeFromCart(product.id)}>
                            <Minus size={14} />
                          </button>
                          <small>{cart.filter((id) => id === product.id).length}</small>
                          <button onClick={() => addToCart(product.id)}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Total</span>
                  <strong>R$ {total.toFixed(2).replace(".", ",")}</strong>
                </div>
                <p className="cart-note">
                  Esta é uma demonstração. O pagamento ainda não está configurado.
                </p>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}

import React, { useMemo, useState } from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Chicken Wrap",
    price: 350,
    category: "Comida",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=1200&auto=format&fit=crop",
    description: "Wrap fresco com frango, salada e molho da casa."
  },
  {
    id: 2,
    name: "Burger Clássico",
    price: 480,
    category: "Comida",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    description: "Burger artesanal com queijo, alface e molho especial."
  },
  {
    id: 3,
    name: "Sumo Natural",
    price: 180,
    category: "Bebidas",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=1200&auto=format&fit=crop",
    description: "Sumo natural fresco, feito no dia."
  },
  {
    id: 4,
    name: "Brownie",
    price: 220,
    category: "Doces",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop",
    description: "Brownie de chocolate com textura intensa."
  }
];

const CUSTOMER_STEPS = [
  ["1", "Abre o link", "O cliente entra na loja pelo telemóvel, sem instalar app."],
  ["2", "Escolhe produtos", "Vê fotos, preços e adiciona ao carrinho."],
  ["3", "Finaliza o pedido", "Preenche nome, telefone, localização e nota."],
  ["4", "Envia no WhatsApp", "O pedido é criado automaticamente e enviado à loja."]
];

const BUSINESS_STEPS = [
  ["1", "Cria a loja", "Nome, logo, WhatsApp e link personalizado."],
  ["2", "Adiciona produtos", "Fotos, preços, descrições e categorias."],
  ["3", "Partilha o link", "Instagram, WhatsApp, Facebook ou QR Code."],
  ["4", "Recebe pedidos", "Tudo chega organizado no WhatsApp da loja."]
];

const BUSINESS_TYPES = [
  "Restaurantes",
  "Lojas de roupa",
  "Mercearias",
  "Farmácias",
  "Salões",
  "Instagram sellers"
];

const FAQS = [
  ["Preciso de ter website?", "Não. A Lomoz cria uma loja online simples que podes partilhar por link."],
  ["Os pedidos chegam onde?", "Directamente no WhatsApp do teu negócio, já organizados."],
  ["Funciona com M-Pesa e e-Mola?", "Sim. Podes mostrar instruções de pagamento locais ao cliente."],
  ["Posso usar domínio .co.mz?", "Sim. Nos planos pagos, podes usar domínio personalizado."]
];

function formatPrice(value) {
  return `${Number(value).toLocaleString("pt-MZ")} MT`;
}

function getCartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function buildWhatsappMessage(cart, customer) {
  const total = getCartTotal(cart);
  const orderLines = cart
    .map((item) => `- ${item.name} x${item.qty} – ${formatPrice(item.price * item.qty)}`)
    .join("\n");

  return `Olá, quero fazer um pedido:\n\n${orderLines}\n\nTotal: ${formatPrice(total)}\n\nNome: ${customer.name || "Não indicado"}\nTelefone: ${customer.phone || "Não indicado"}\nLocalização: ${customer.location || "Não indicada"}\nNota: ${customer.note || "Sem nota"}`;
}

function Icon({ name, size = 20, className = "" }) {
  const icons = {
    store: "M3 9.5 5 4h14l2 5.5M5 9.5V20h14V9.5M8 20v-6h8v6M3 9.5h18M7 4v5.5M17 4v5.5",
    cart: "M6 6h15l-1.5 8h-12L6 6ZM6 6 5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    message: "M21 12a8 8 0 0 1-8 8H7l-4 2 1.5-4A8 8 0 1 1 21 12Z",
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    trash: "M4 7h16M9 7V5h6v2M7 7l1 14h8l1-14",
    check: "M20 6 9 17l-5-5",
    menu: "M4 6h16M4 12h16M4 18h16",
    close: "M6 6l12 12M18 6 6 18",
    link: "M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 20"
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function StorePreview({ cartCount }) {
  return (
    <div className="rounded-[2rem] border border-background/10 bg-white/70 p-4 shadow-2xl">
      <div className="rounded-[1.5rem] bg-white p-4 text-background">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-primary">Demo Store</p>
            <h3 className="text-2xl font-black">Kay Brunch</h3>
          </div>
          <div className="rounded-full bg-secondary/50 px-3 py-1 text-sm font-bold">{cartCount} items</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="overflow-hidden rounded-2xl border border-background/10 bg-light">
              <img src={product.image} alt={product.name} className="h-24 w-full object-cover" />
              <div className="p-3">
                <h4 className="text-sm font-black">{product.name}</h4>
                <p className="text-xs font-bold text-background/60">{formatPrice(product.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BusinessPreview() {
  return (
    <div className="rounded-[2rem] border border-background/10 bg-white p-5 text-background shadow-2xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase text-primary">Painel do vendedor</p>
          <h3 className="text-2xl font-black">Kay Brunch</h3>
        </div>
        <span className="rounded-full bg-primary px-3 py-1 text-xs font-black text-white">Online</span>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-background/10 p-4">
          <p className="text-xs font-bold uppercase text-background/40">Link da loja</p>
          <div className="mt-2 flex items-center gap-2 rounded-full bg-light px-4 py-3 text-sm font-bold">
            <Icon name="link" size={16} /> lomoz.co.mz/kaybrunch
          </div>
        </div>

        <div className="rounded-2xl border border-background/10 p-4">
          <p className="text-xs font-bold uppercase text-background/40">Novo produto</p>
          <div className="mt-3 grid grid-cols-[72px_1fr] gap-3">
            <img src={PRODUCTS[1].image} alt="Produto" className="h-20 rounded-xl object-cover" />
            <div>
              <p className="font-black">Burger Clássico</p>
              <p className="text-sm text-background/60">480 MT · Comida</p>
              <button className="mt-3 rounded-full bg-background px-4 py-2 text-xs font-black text-light">Adicionar produto</button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-background/10 p-4">
          <p className="text-xs font-bold uppercase text-background/40">Último pedido</p>
          <p className="mt-2 text-sm text-background/60">Chicken Wrap x2 · Sumo Natural x1</p>
          <p className="mt-1 text-xl font-black">880 MT</p>
        </div>
      </div>
    </div>
  );
}

export default function LomozMvpDemo() {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({ name: "", phone: "", location: "", note: "" });
  const [showDemo, setShowDemo] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeExperience, setActiveExperience] = useState("customer");

  const whatsappNumber = "258840000000";
  const total = useMemo(() => getCartTotal(cart), [cart]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const canSend = cart.length > 0 && customer.name.trim() && customer.location.trim();

  const addToCart = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) return current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...current, { ...product, qty: 1 }];
    });
  };

  const decreaseQty = (id) => {
    setCart((current) => current.map((item) => item.id === id ? { ...item, qty: item.qty - 1 } : item).filter((item) => item.qty > 0));
  };

  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));

  const generateWhatsappLink = () => {
    const message = buildWhatsappMessage(cart, customer);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const steps = activeExperience === "customer" ? CUSTOMER_STEPS : BUSINESS_STEPS;

  return (
    <div className="min-h-screen bg-light text-background">
      <header className="sticky top-0 z-50 border-b border-background/10 bg-light/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-background text-light">
              <Icon name="store" size={22} />
            </div>
            <span className="text-2xl font-black tracking-tight">Lomoz</span>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-background/70 md:flex">
            <a href="#experiencia" className="hover:text-primary">Como funciona</a>
            <a href="#demo" className="hover:text-primary">Loja exemplo</a>
            <a href="#planos" className="hover:text-primary">Planos</a>
          </nav>

          <button onClick={() => setShowDemo(true)} className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:scale-105 md:block">
            Ver loja exemplo
          </button>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden" aria-label="Abrir menu">
            {mobileMenu ? <Icon name="close" /> : <Icon name="menu" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-background/10 px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-background/80">
              <a href="#experiencia" onClick={() => setMobileMenu(false)}>Como funciona</a>
              <a href="#demo" onClick={() => setMobileMenu(false)}>Loja exemplo</a>
              <a href="#planos" onClick={() => setMobileMenu(false)}>Planos</a>
              <button onClick={() => { setShowDemo(true); setMobileMenu(false); }} className="rounded-full bg-primary px-5 py-3 font-bold text-white">
                Ver loja exemplo
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden px-5 py-20 md:py-28">
          <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-background/10 bg-white/40 px-4 py-2 text-sm text-background/70">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Feito para negócios em Moçambique
              </div>
              <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
                Vende pelo WhatsApp com uma loja profissional.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-background/70">
                Cria o teu catálogo, partilha o link e recebe pedidos organizados automaticamente.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#demo" className="rounded-full bg-primary px-7 py-4 text-center font-black text-white transition hover:scale-105">
                  Ver loja exemplo
                </a>
                <a href="#experiencia" className="rounded-full border border-background/20 px-7 py-4 text-center font-bold text-background transition hover:bg-white/50">
                  Tenho um negócio
                </a>
              </div>

              <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
                {["Sem app", "Sem comissões", "M-Pesa / e-Mola"].map((item) => (
                  <div key={item} className="rounded-2xl border border-background/10 bg-white/40 px-4 py-3 text-sm font-bold text-background/80">
                    <span className="mr-2 text-primary">✓</span>{item}
                  </div>
                ))}
              </div>
            </div>

            <StorePreview cartCount={cartCount} />
          </div>
        </section>

        <section id="experiencia" className="px-5 py-16">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">Como funciona</p>
            <h2 className="max-w-4xl text-3xl font-black md:text-5xl">Simples para o cliente. Fácil para o dono da loja.</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-background/65">
              A Lomoz mostra valor dos dois lados: quem compra faz o pedido em poucos cliques; quem vende recebe tudo organizado no WhatsApp.
            </p>

            <div className="mt-8 flex max-w-xl rounded-full border border-background/10 bg-white/40 p-1">
              <button onClick={() => setActiveExperience("customer")} className={`flex-1 rounded-full px-5 py-3 text-sm font-black transition ${activeExperience === "customer" ? "bg-background text-light" : "text-background/70 hover:text-background"}`}>
                Sou cliente
              </button>
              <button onClick={() => setActiveExperience("business")} className={`flex-1 rounded-full px-5 py-3 text-sm font-black transition ${activeExperience === "business" ? "bg-background text-light" : "text-background/70 hover:text-background"}`}>
                Tenho um negócio
              </button>
            </div>

            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="grid gap-4 md:grid-cols-2">
                {steps.map(([num, title, text]) => (
                  <div key={num} className="rounded-[2rem] border border-background/10 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-xl font-black text-white">{num}</div>
                    <h3 className="text-xl font-black">{title}</h3>
                    <p className="mt-2 text-background/60">{text}</p>
                  </div>
                ))}
              </div>
              {activeExperience === "customer" ? <StorePreview cartCount={cartCount} /> : <BusinessPreview />}
            </div>
          </div>
        </section>

        <section id="para-quem" className="px-5 py-16">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-background/10 bg-white/40 p-6 md:p-10">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div>
                <p className="text-sm font-bold uppercase text-primary">Para quem é</p>
                <h2 className="mt-3 text-3xl font-black md:text-5xl">Ideal para negócios que vendem todos os dias.</h2>
                <p className="mt-4 text-background/65">Perfeito para quem já usa WhatsApp e Instagram para vender, mas precisa de parecer mais profissional e organizar melhor os pedidos.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {BUSINESS_TYPES.map((type) => (
                  <div key={type} className="rounded-2xl bg-white px-5 py-4 font-black text-background shadow-sm">
                    {type}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="px-5 py-16">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-background/10 bg-white/40 p-6 md:p-10">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase text-primary">Loja exemplo</p>
                <h2 className="mt-2 text-3xl font-black md:text-5xl">Experimenta como cliente.</h2>
                <p className="mt-3 max-w-2xl text-background/65">Adiciona produtos, preenche os dados e testa o envio automático para WhatsApp.</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-background">
                <Icon name="cart" size={16} /> {cartCount}
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="grid gap-4 sm:grid-cols-2">
                {PRODUCTS.map((product) => (
                  <div key={product.id} className="overflow-hidden rounded-[1.5rem] bg-white text-background shadow-sm">
                    <img src={product.image} alt={product.name} className="h-44 w-full object-cover" />
                    <div className="p-5">
                      <div className="mb-2 flex items-start justify-between gap-4">
                        <h3 className="text-xl font-black">{product.name}</h3>
                        <span className="rounded-full bg-secondary/50 px-3 py-1 text-sm font-black">{formatPrice(product.price)}</span>
                      </div>
                      <p className="min-h-10 text-sm text-background/60">{product.description}</p>
                      <button onClick={() => addToCart(product)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-background px-5 py-3 font-black text-light transition hover:scale-[1.02]">
                        <Icon name="plus" size={18} /> Adicionar
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-[1.5rem] bg-white p-5 text-background shadow-sm lg:sticky lg:top-24 lg:self-start">
                <h3 className="mb-4 text-2xl font-black">Carrinho</h3>

                {cart.length === 0 ? (
                  <div className="rounded-2xl bg-light p-5 text-center text-background/50">O carrinho ainda está vazio.</div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-background/10 p-3">
                        <div>
                          <p className="font-black">{item.name}</p>
                          <p className="text-sm text-background/50">{formatPrice(item.price * item.qty)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => decreaseQty(item.id)} className="rounded-full bg-light p-2" aria-label="Diminuir quantidade"><Icon name="minus" size={14} /></button>
                          <span className="w-5 text-center font-black">{item.qty}</span>
                          <button onClick={() => addToCart(item)} className="rounded-full bg-light p-2" aria-label="Aumentar quantidade"><Icon name="plus" size={14} /></button>
                          <button onClick={() => removeItem(item.id)} className="rounded-full bg-light p-2" aria-label="Remover produto"><Icon name="trash" size={14} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="my-5 border-t border-background/10 pt-5">
                  <div className="flex items-center justify-between text-xl font-black">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Nome" className="w-full rounded-2xl border border-background/10 px-4 py-3 outline-none focus:border-primary" />
                  <input value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="Telefone" className="w-full rounded-2xl border border-background/10 px-4 py-3 outline-none focus:border-primary" />
                  <input value={customer.location} onChange={(e) => setCustomer({ ...customer, location: e.target.value })} placeholder="Localização" className="w-full rounded-2xl border border-background/10 px-4 py-3 outline-none focus:border-primary" />
                  <textarea value={customer.note} onChange={(e) => setCustomer({ ...customer, note: e.target.value })} placeholder="Nota opcional" className="min-h-24 w-full rounded-2xl border border-background/10 px-4 py-3 outline-none focus:border-primary" />
                </div>

                <a href={canSend ? generateWhatsappLink() : undefined} target="_blank" rel="noreferrer" onClick={(e) => { if (!canSend) e.preventDefault(); }} className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 font-black transition ${canSend ? "bg-primary text-white hover:scale-[1.02]" : "cursor-not-allowed bg-background/10 text-background/40"}`}>
                  <Icon name="message" size={20} /> Enviar via WhatsApp
                </a>
                <p className="mt-3 text-center text-xs text-background/50">Para testar, altera o número de WhatsApp no código.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="planos" className="px-5 py-16">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">Planos</p>
            <h2 className="text-3xl font-black md:text-5xl">Começa simples. Cresce quando precisares.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-[2rem] border border-background/10 bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-black">Starter</h3>
                <p className="mt-2 text-background/60">Para começar a vender online.</p>
                <p className="mt-6 text-4xl font-black">Grátis</p>
                <ul className="mt-6 space-y-3 text-background/70">
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Até 10 produtos</li>
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Link da loja</li>
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Pedido via WhatsApp</li>
                </ul>
              </div>
              <div className="rounded-[2rem] bg-primary p-8 text-white shadow-sm">
                <p className="mb-4 inline-flex rounded-full bg-background px-3 py-1 text-xs font-black uppercase text-light">Mais recomendado</p>
                <h3 className="text-2xl font-black">Business</h3>
                <p className="mt-2 text-white/80">Para negócios que vendem todos os dias.</p>
                <p className="mt-6 text-4xl font-black">500MT/mês</p>
                <ul className="mt-6 space-y-3 text-white/90">
                  <li className="flex gap-2"><Icon name="check" /> Produtos ilimitados</li>
                  <li className="flex gap-2"><Icon name="check" /> Categorias</li>
                  <li className="flex gap-2"><Icon name="check" /> Pagamentos locais</li>
                  <li className="flex gap-2"><Icon name="check" /> Domínio .co.mz</li>
                </ul>
              </div>
              <div className="rounded-[2rem] border border-background/10 bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-black">Custom</h3>
                <p className="mt-2 text-background/60">Para marcas com necessidades especiais.</p>
                <p className="mt-6 text-4xl font-black">Sob consulta</p>
                <ul className="mt-6 space-y-3 text-background/70">
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Domínio próprio</li>
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Setup assistido</li>
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Personalização extra</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="px-5 py-16">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-center text-sm font-bold uppercase tracking-wide text-primary">FAQ</p>
            <h2 className="text-center text-3xl font-black md:text-5xl">Perguntas frequentes</h2>
            <div className="mt-10 grid gap-4">
              {FAQS.map(([q, a]) => (
                <div key={q} className="rounded-[1.5rem] border border-background/10 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-black">{q}</h3>
                  <p className="mt-2 text-background/60">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-background p-8 text-center text-light md:p-12">
            <p className="text-sm font-bold uppercase text-light/60">Pronto para testar?</p>
            <h2 className="mt-3 text-4xl font-black md:text-6xl">Cria a tua loja e começa a vender pelo WhatsApp.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-light/70">A Lomoz é feita para negócios que querem começar rápido, sem tecnologia complicada.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={() => setShowDemo(true)} className="rounded-full bg-primary px-7 py-4 font-black text-white transition hover:scale-105">
                Criar loja grátis
              </button>
              <a href="https://wa.me/258840000000" target="_blank" rel="noreferrer" className="rounded-full border border-light/20 px-7 py-4 font-black text-light transition hover:bg-light/10">
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-background/10 px-5 py-8 text-center text-sm text-background/50">
        Lomoz — loja online simples para Moçambique.
      </footer>

      {showDemo && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-background/70 p-5 backdrop-blur-sm">
          <div className="max-w-md rounded-[2rem] bg-white p-6 text-background shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl font-black">Demo activa</h3>
              <button onClick={() => setShowDemo(false)} className="rounded-full bg-light p-2" aria-label="Fechar modal"><Icon name="close" /></button>
            </div>
            <p className="text-background/60">Desce até à secção “Loja exemplo”, adiciona produtos ao carrinho e testa o checkout via WhatsApp.</p>
            <button onClick={() => setShowDemo(false)} className="mt-5 w-full rounded-full bg-background px-5 py-3 font-black text-light">
              Começar teste
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

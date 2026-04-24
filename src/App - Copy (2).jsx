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
    name: "Burger Cl\u00e1ssico",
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

function formatPrice(value) {
  return `${Number(value).toLocaleString("pt-MZ")} MT`;
}

function getCartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function buildWhatsappMessage(cart, customer) {
  const total = getCartTotal(cart);
  const orderLines = cart
    .map((item) => `- ${item.name} x${item.qty} - ${formatPrice(item.price * item.qty)}`)
    .join("\n");

  return `Ol\u00e1, quero fazer um pedido:\n\n${orderLines}\n\nTotal: ${formatPrice(total)}\n\nNome: ${customer.name || "N\u00e3o indicado"}\nTelefone: ${customer.phone || "N\u00e3o indicado"}\nLocaliza\u00e7\u00e3o: ${customer.location || "N\u00e3o indicada"}\nNota: ${customer.note || "Sem nota"}`;
}

function runTests() {
  const sampleCart = [
    { id: 1, name: "Produto A", price: 100, qty: 2 },
    { id: 2, name: "Produto B", price: 50, qty: 1 }
  ];

  console.assert(formatPrice(150) === "150 MT", "formatPrice deve formatar valores em MT");
  console.assert(getCartTotal(sampleCart) === 250, "getCartTotal deve calcular o total do carrinho");
  console.assert(
    buildWhatsappMessage(sampleCart, { name: "Zein", phone: "", location: "Maputo", note: "" }).includes("Total: 250 MT"),
    "buildWhatsappMessage deve incluir o total"
  );
  console.assert(
    buildWhatsappMessage(sampleCart, { name: "Zein", phone: "", location: "Maputo", note: "" }).includes("Nome: Zein"),
    "buildWhatsappMessage deve incluir o nome do cliente"
  );
}

runTests();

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
    close: "M6 6l12 12M18 6 6 18"
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export default function LomozMvpDemo() {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({ name: "", phone: "", location: "", note: "" });
  const [showDemo, setShowDemo] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const whatsappNumber = "258848801138";

  const total = useMemo(() => getCartTotal(cart), [cart]);

  const addToCart = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) {
        return current.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...current, { ...product, qty: 1 }];
    });
  };

  const decreaseQty = (id) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const generateWhatsappLink = () => {
    const message = buildWhatsappMessage(cart, customer);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const canSend = cart.length > 0 && customer.name.trim() && customer.location.trim();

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
            <a href="#como" className="hover:text-primary">Como funciona</a>
            <a href="#demo" className="hover:text-primary">Demo</a>
            <a href="#planos" className="hover:text-primary">Planos</a>
          </nav>

          <button onClick={() => setShowDemo(true)} className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-accent md:block">
            Testar demo
          </button>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden" aria-label="Abrir menu">
            {mobileMenu ? <Icon name="close" /> : <Icon name="menu" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-background/10 px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4 text-background/80">
              <a href="#como" onClick={() => setMobileMenu(false)}>Como funciona</a>
              <a href="#demo" onClick={() => setMobileMenu(false)}>Demo</a>
              <a href="#planos" onClick={() => setMobileMenu(false)}>Planos</a>
              <button onClick={() => { setShowDemo(true); setMobileMenu(false); }} className="rounded-full bg-primary px-5 py-3 font-bold text-white">
                Testar demo
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden px-5 py-20 md:py-28">
          <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/50 px-4 py-2 text-sm text-background/70">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {"Feito para vender em Mo\u00e7ambique"}
              </div>
              <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
                A tua loja online em minutos.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-background/70">
                {"Cria um cat\u00e1logo, recebe pedidos pelo WhatsApp e vende online sem precisar de app, programador ou site caro."}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => setShowDemo(true)} className="rounded-full bg-primary px-7 py-4 font-black text-white transition hover:bg-accent">
                  Testar demo
                </button>
                <a href="#como" className="rounded-full border border-background/20 px-7 py-4 text-center font-bold text-background transition hover:bg-secondary">
                  Ver como funciona
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-background/10 bg-white/70 p-4 shadow-2xl">
              <div className="rounded-[1.5rem] bg-white p-4 text-background">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase text-primary">Demo Store</p>
                    <h3 className="text-2xl font-black">Kay Brunch</h3>
                  </div>
                  <div className="rounded-full bg-secondary/40 px-3 py-1 text-sm font-bold">{cartCount} items</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {PRODUCTS.slice(0, 4).map((product) => (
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
          </div>
        </section>

        <section id="como" className="px-5 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-black md:text-5xl">Como funciona</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {[
                ["1", "Cria a loja", "Nome, logo, WhatsApp e link."],
                ["2", "Adiciona produtos", "Fotos, pre\u00e7os e descri\u00e7\u00f5es."],
                ["3", "Partilha o link", "Instagram, WhatsApp ou bio."],
                ["4", "Recebe pedidos", "Tudo chega directo no WhatsApp."]
              ].map(([num, title, text]) => (
                <div key={num} className="rounded-[2rem] border border-primary/20 bg-white p-6 shadow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-xl font-black text-white">{num}</div>
                  <h3 className="text-xl font-black">{title}</h3>
                  <p className="mt-2 text-background/60">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="px-5 py-16">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-background/10 bg-white/70 p-6 shadow-sm md:p-10">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase text-primary">Loja demo</p>
                    <h2 className="text-3xl font-black md:text-5xl">Kay Brunch</h2>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-secondary/50 px-4 py-2 text-sm font-black text-background">
                    <Icon name="cart" size={16} /> {cartCount}
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {PRODUCTS.map((product) => (
                    <div key={product.id} className="overflow-hidden rounded-[1.5rem] bg-light text-background shadow-sm">
                      <img src={product.image} alt={product.name} className="h-44 w-full object-cover" />
                      <div className="p-5">
                        <div className="mb-2 flex items-start justify-between gap-4">
                          <h3 className="text-xl font-black">{product.name}</h3>
                          <span className="rounded-full bg-secondary/50 px-3 py-1 text-sm font-black">{formatPrice(product.price)}</span>
                        </div>
                        <p className="min-h-10 text-sm text-background/60">{product.description}</p>
                        <button onClick={() => addToCart(product)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-background px-5 py-3 font-black text-light transition hover:bg-primary">
                          <Icon name="plus" size={18} /> Adicionar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] bg-light p-5 text-background shadow-sm lg:sticky lg:top-24 lg:self-start">
                <h3 className="mb-4 text-2xl font-black">Carrinho</h3>

                {cart.length === 0 ? (
                  <div className="rounded-2xl bg-white p-5 text-center text-background/50">
                    {"O carrinho ainda est\u00e1 vazio."}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-background/10 bg-white p-3">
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
                  <input value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Nome" className="w-full rounded-2xl border border-background/10 bg-white px-4 py-3 outline-none focus:border-primary" />
                  <input value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="Telefone" className="w-full rounded-2xl border border-background/10 bg-white px-4 py-3 outline-none focus:border-primary" />
                  <input value={customer.location} onChange={(e) => setCustomer({ ...customer, location: e.target.value })} placeholder="Localiza\u00e7\u00e3o" className="w-full rounded-2xl border border-background/10 bg-white px-4 py-3 outline-none focus:border-primary" />
                  <textarea value={customer.note} onChange={(e) => setCustomer({ ...customer, note: e.target.value })} placeholder="Nota opcional" className="min-h-24 w-full rounded-2xl border border-background/10 bg-white px-4 py-3 outline-none focus:border-primary" />
                </div>

                <a href={canSend ? generateWhatsappLink() : undefined} target="_blank" rel="noreferrer" onClick={(e) => { if (!canSend) e.preventDefault(); }} className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 font-black transition ${canSend ? "bg-primary text-white hover:bg-accent" : "cursor-not-allowed bg-background/10 text-background/40"}`}>
                  <Icon name="message" size={20} /> Enviar via WhatsApp
                </a>
                <p className="mt-3 text-center text-xs text-background/50">{"Para testar, altera o n\u00famero de WhatsApp no c\u00f3digo."}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="planos" className="px-5 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-black md:text-5xl">Planos simples</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[2rem] border border-background/10 bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-black">Starter</h3>
                <p className="mt-2 text-background/60">{"Para come\u00e7ar a vender online."}</p>
                <p className="mt-6 text-4xl font-black">{"Gr\u00e1tis"}</p>
                <ul className="mt-6 space-y-3 text-background/70">
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> {"At\u00e9 10 produtos"}</li>
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Link da loja</li>
                  <li className="flex gap-2"><Icon name="check" className="text-primary" /> Pedido via WhatsApp</li>
                </ul>
              </div>
              <div className="rounded-[2rem] bg-primary p-8 text-white shadow-sm">
                <h3 className="text-2xl font-black">Business</h3>
                <p className="mt-2 text-white/80">{"Para neg\u00f3cios que vendem todos os dias."}</p>
                <p className="mt-6 text-4xl font-black">{"500MT/m\u00eas"}</p>
                <ul className="mt-6 space-y-3 text-white/90">
                  <li className="flex gap-2"><Icon name="check" /> Produtos ilimitados</li>
                  <li className="flex gap-2"><Icon name="check" /> Categorias</li>
                  <li className="flex gap-2"><Icon name="check" /> Pagamentos locais</li>
                  <li className="flex gap-2"><Icon name="check" /> {"Dom\u00ednio .co.mz"}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-background/10 px-5 py-8 text-center text-sm text-background/50">
        {"Lomoz - loja online simples para Mo\u00e7ambique."}
      </footer>

      {showDemo && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-background/70 p-5 backdrop-blur-sm">
          <div className="max-w-md rounded-[2rem] bg-light p-6 text-background shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl font-black">Demo activa</h3>
              <button onClick={() => setShowDemo(false)} className="rounded-full bg-white p-2" aria-label="Fechar modal"><Icon name="close" /></button>
            </div>
            <p className="text-background/60">{"Desce at\u00e9 \u00e0 sec\u00e7\u00e3o Loja demo, adiciona produtos ao carrinho e testa o checkout via WhatsApp."}</p>
            <button onClick={() => setShowDemo(false)} className="mt-5 w-full rounded-full bg-primary px-5 py-3 font-black text-white">
              {"Come\u00e7ar teste"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
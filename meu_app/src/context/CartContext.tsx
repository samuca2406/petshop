import { createContext, useContext, useState, ReactNode } from 'react';

type Produto = {
  nome: string;
  preco: string;
};

type CartContextType = {
  carrinho: Produto[];
  adicionar: (produto: Produto) => void;
  remover: (index: number) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [carrinho, setCarrinho] = useState<Produto[]>([]);

  function adicionar(produto: Produto) {
    setCarrinho((prev) => [...prev, produto]);
  }

  function remover(index: number) {
    setCarrinho((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <CartContext.Provider value={{ carrinho, adicionar, remover }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro do CartProvider');
  return context;
}
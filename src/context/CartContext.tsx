import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'ADD_ITEMS_WITH_QUANTITY'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' };

interface CartContextType extends CartState {
  addItem: (product: Product) => void;
  addItemsWithQuantity: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Track reducer calls to prevent React StrictMode double-execution
let lastReducerCall: { type: string; timestamp: number; payload?: any } | null = null;

const cartReducer = (state: CartState, action: CartAction): CartState => {
  const now = Date.now();
  
  // Get payload safely (some actions don't have payload)
  const currentPayload = 'payload' in action ? action.payload : undefined;
  
  // Prevent duplicate reducer calls within 50ms (React StrictMode protection)
  if (lastReducerCall && 
      lastReducerCall.type === action.type &&
      now - lastReducerCall.timestamp < 50 &&
      JSON.stringify(lastReducerCall.payload) === JSON.stringify(currentPayload)) {
    console.log('🚫 Blocked duplicate reducer call for:', action.type);
    return state;
  }
  
  lastReducerCall = { type: action.type, timestamp: now, payload: currentPayload };
  
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === action.payload.id
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += 1;
        return {
          ...state,
          items: updatedItems,
          total: calculateTotal(updatedItems),
          itemCount: calculateItemCount(updatedItems),
        };
      }

      const newItems = [...state.items, { product: action.payload, quantity: 1 }];
      return {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };

    case 'ADD_ITEMS_WITH_QUANTITY':
      console.log('🔄 ADD_ITEMS_WITH_QUANTITY reducer called:', {
        productName: action.payload.product.name,
        quantityToAdd: action.payload.quantity,
        currentItems: state.items.map(item => ({ name: item.product.name, qty: item.quantity }))
      });
      
      const existingBulkItemIndex = state.items.findIndex(
        item => item.product.id === action.payload.product.id
      );

      if (existingBulkItemIndex > -1) {
        const updatedBulkItems = [...state.items];
        const oldQuantity = updatedBulkItems[existingBulkItemIndex].quantity;
        updatedBulkItems[existingBulkItemIndex].quantity += action.payload.quantity;
        
        console.log('📈 Updated existing item:', {
          productName: action.payload.product.name,
          oldQuantity,
          quantityAdded: action.payload.quantity,
          newQuantity: updatedBulkItems[existingBulkItemIndex].quantity
        });
        
        return {
          ...state,
          items: updatedBulkItems,
          total: calculateTotal(updatedBulkItems),
          itemCount: calculateItemCount(updatedBulkItems),
        };
      }

      const newBulkItems = [...state.items, { product: action.payload.product, quantity: action.payload.quantity }];
      
      console.log('➕ Added new item:', {
        productName: action.payload.product.name,
        quantity: action.payload.quantity,
        totalItems: newBulkItems.length
      });
      
      return {
        ...state,
        items: newBulkItems,
        total: calculateTotal(newBulkItems),
        itemCount: calculateItemCount(newBulkItems),
      };

    case 'REMOVE_ITEM':
      const filteredItems = state.items.filter(
        item => item.product.id !== action.payload
      );
      return {
        ...state,
        items: filteredItems,
        total: calculateTotal(filteredItems),
        itemCount: calculateItemCount(filteredItems),
      };

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: action.payload.id });
      }

      const updatedItems = state.items.map(item =>
        item.product.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

      return {
        ...state,
        items: updatedItems,
        total: calculateTotal(updatedItems),
        itemCount: calculateItemCount(updatedItems),
      };

    case 'CLEAR_CART':
      return {
        items: [],
        total: 0,
        itemCount: 0,
      };

    default:
      return state;
  }
};

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
};

const calculateItemCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    itemCount: 0,
  });

  const lastActionRef = React.useRef<{ productId: string; timestamp: number; actionType: string; quantity?: number } | null>(null);

  const addItem = (product: Product) => {
    const timestamp = Date.now();
    
    // Prevent double-dispatch within 100ms (React StrictMode protection)
    if (lastActionRef.current && 
        lastActionRef.current.productId === product.id && 
        lastActionRef.current.actionType === 'ADD_ITEM' &&
        timestamp - lastActionRef.current.timestamp < 100) {
      return;
    }
    
    lastActionRef.current = { productId: product.id, timestamp, actionType: 'ADD_ITEM' };
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const isInCart = (productId: string): boolean => {
    return state.items.some(item => item.product.id === productId);
  };

  const addItemsWithQuantity = (product: Product, quantity: number) => {
    const timestamp = Date.now();
    
    console.log('🔍 addItemsWithQuantity called:', {
      productId: product.id,
      productName: product.name,
      quantity,
      timestamp,
      lastAction: lastActionRef.current
    });
    
    // Prevent double-dispatch within 100ms (React StrictMode protection)
    if (lastActionRef.current && 
        lastActionRef.current.productId === product.id && 
        lastActionRef.current.actionType === 'ADD_ITEMS_WITH_QUANTITY' &&
        lastActionRef.current.quantity === quantity &&
        timestamp - lastActionRef.current.timestamp < 100) {
      console.log('🚫 Blocked duplicate dispatch');
      return;
    }
    
    lastActionRef.current = { productId: product.id, timestamp, actionType: 'ADD_ITEMS_WITH_QUANTITY', quantity };
    
    console.log('✅ Dispatching ADD_ITEMS_WITH_QUANTITY', { product: product.name, quantity });
    
    // Use single dispatch with the specific quantity
    dispatch({ type: 'ADD_ITEMS_WITH_QUANTITY', payload: { product, quantity } });
  };

  const value: CartContextType = {
    ...state,
    addItem,
    addItemsWithQuantity,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
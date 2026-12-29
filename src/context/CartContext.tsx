import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ISO_COLLECTION,
  ISO_CUSTOM_SWATCHES,
  ISO_PRODUCTS,
  normalizeHex,
} from '@/data/collection';

const STORAGE_KEY = 'iso-luxury-cart-v1';
const MAX_QUANTITY = 99;

export interface CartItem {
  /** Stable identifier: "standard:<productId>" or "custom:<#RRGGBB>" */
  id: string;
  productId: string;
  name: string;
  shadeName: string;
  shadeHex: string;
  isCustom: boolean;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface CartContextValue {
  items: readonly CartItem[];
  itemCount: number;
  subtotal: number;
  isBagOpen: boolean;
  isCustomModalOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  toggleBag: () => void;
  openCustomModal: () => void;
  closeCustomModal: () => void;
  addStandardItem: (productId: string, openDrawer?: boolean) => void;
  addCustomItem: (shadeHex: string, shadeName?: string, openDrawer?: boolean) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  removeItem: (itemId: string) => void;
  clearBag: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

/**
 * Safely parse and sanitize cart items persisted in localStorage.
 * Recomputes authoritative product name, image, and INR price from ISO_PRODUCTS
 * so corrupted or outdated stored payloads can never skew totals.
 */
function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const sanitized: CartItem[] = [];
    const seenIds = new Set<string>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }

      const candidate = entry as Record<string, unknown>;
      const productId = typeof candidate.productId === 'string' ? candidate.productId : '';
      const rawQty = typeof candidate.quantity === 'number' ? candidate.quantity : 0;
      const quantity = Math.floor(rawQty);

      if (!Number.isFinite(quantity) || quantity < 1) {
        continue;
      }

      const clampedQty = Math.min(quantity, MAX_QUANTITY);
      const product = ISO_PRODUCTS.find((p) => p.id === productId);
      if (!product) {
        continue;
      }

      if (product.isCustom) {
        const rawHex = typeof candidate.shadeHex === 'string' ? candidate.shadeHex : '';
        const validHex = normalizeHex(rawHex);
        if (!validHex) {
          continue;
        }

        const id = `custom:${validHex}`;
        if (seenIds.has(id)) {
          continue;
        }
        seenIds.add(id);

        const matchedSwatch = ISO_CUSTOM_SWATCHES.find(
          (sw) => sw.hex.toUpperCase() === validHex,
        );
        const storedName =
          typeof candidate.shadeName === 'string' ? candidate.shadeName.trim().slice(0, 48) : '';
        const shadeName = storedName || matchedSwatch?.name || 'Custom Shade';

        sanitized.push({
          id,
          productId: product.id,
          name: product.name,
          shadeName,
          shadeHex: validHex,
          isCustom: true,
          unitPrice: product.price,
          quantity: clampedQty,
          image: product.image,
        });
      } else {
        const id = `standard:${product.id}`;
        if (seenIds.has(id)) {
          continue;
        }
        seenIds.add(id);

        sanitized.push({
          id,
          productId: product.id,
          name: product.name,
          shadeName: product.shadeLabel,
          shadeHex: product.swatchHex,
          isCustom: false,
          unitPrice: product.price,
          quantity: clampedQty,
          image: product.image,
        });
      }
    }

    return sanitized;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  // Persist changes safely to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota / privacy-mode storage failures gracefully
    }
  }, [items]);

  const openBag = useCallback(() => {
    setIsCustomModalOpen(false);
    setIsBagOpen(true);
  }, []);

  const closeBag = useCallback(() => setIsBagOpen(false), []);
  const toggleBag = useCallback(() => {
    setIsCustomModalOpen(false);
    setIsBagOpen((open) => !open);
  }, []);

  const openCustomModal = useCallback(() => {
    setIsBagOpen(false);
    setIsCustomModalOpen(true);
  }, []);

  const closeCustomModal = useCallback(() => setIsCustomModalOpen(false), []);

  const addStandardItem = useCallback((productId: string, openDrawer = true) => {
    const product = ISO_COLLECTION.shades.find((shade) => shade.id === productId);
    if (!product) {
      return;
    }

    const itemId = `standard:${product.id}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
            : item,
        );
      }

      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: product.name,
          shadeName: product.shadeLabel,
          shadeHex: product.swatchHex,
          isCustom: false,
          unitPrice: product.price,
          quantity: 1,
          image: product.image,
        },
      ];
    });

    if (openDrawer) {
      setIsCustomModalOpen(false);
      setIsBagOpen(true);
    }
  }, []);

  const addCustomItem = useCallback(
    (shadeHex: string, shadeName?: string, openDrawer = true) => {
      const validHex = normalizeHex(shadeHex);
      if (!validHex) {
        return;
      }

      const customProduct = ISO_COLLECTION.customEdit;
      const itemId = `custom:${validHex}`;
      const matchedSwatch = ISO_CUSTOM_SWATCHES.find(
        (sw) => sw.hex.toUpperCase() === validHex,
      );
      const resolvedName =
        shadeName?.trim().slice(0, 48) || matchedSwatch?.name || 'Custom Shade';

      setItems((prev) => {
        const existing = prev.find((item) => item.id === itemId);
        if (existing) {
          return prev.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  shadeName: resolvedName,
                  quantity: Math.min(item.quantity + 1, MAX_QUANTITY),
                }
              : item,
          );
        }

        return [
          ...prev,
          {
            id: itemId,
            productId: customProduct.id,
            name: customProduct.name,
            shadeName: resolvedName,
            shadeHex: validHex,
            isCustom: true,
            unitPrice: customProduct.price,
            quantity: 1,
            image: customProduct.image,
          },
        ];
      });

      if (openDrawer) {
        setIsCustomModalOpen(false);
        setIsBagOpen(true);
      }
    },
    [],
  );

  const updateQuantity = useCallback((itemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: Math.min(item.quantity + delta, MAX_QUANTITY) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      isBagOpen,
      isCustomModalOpen,
      openBag,
      closeBag,
      toggleBag,
      openCustomModal,
      closeCustomModal,
      addStandardItem,
      addCustomItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      itemCount,
      subtotal,
      isBagOpen,
      isCustomModalOpen,
      openBag,
      closeBag,
      toggleBag,
      openCustomModal,
      closeCustomModal,
      addStandardItem,
      addCustomItem,
      updateQuantity,
      removeItem,
      clearBag,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

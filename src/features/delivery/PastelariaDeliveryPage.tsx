import React, { useEffect, useMemo, useState } from 'react';
import { trackDeliveryEvent } from '../../utils/analytics';
import { useRouteSeo } from '../../utils/seo';
import { SITE_ORIGIN } from '../../utils/siteOrigin';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { FloatingConversionBar } from './components/FloatingConversionBar';
import { MenuCatalogSection } from './components/MenuCatalogSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PastelariaHeader } from './components/PastelariaHeader';
import { PastelariaHero } from './components/PastelariaHero';
import { PastelariaStoreInfoSection } from './components/PastelariaStoreInfoSection';
import { ProductDetailSheet } from './components/ProductDetailSheet';
import { PASTELARIA_CONFIG } from './config/pastelariaConfig';
import { DEMO_CATEGORIES, DEMO_MENU_ITEMS } from './data/demoMenu';
import { useDeliveryCart } from './hooks/useDeliveryCart';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { CartItem, MenuItem, SelectedCustomization } from './types/delivery';
import { evaluateOperatingStatus } from './utils/operatingHours';

interface PastelariaDeliveryPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const PastelariaDeliveryPage: React.FC<PastelariaDeliveryPageProps> = ({
  onNavigate,
}) => {
  const isOnline = useOnlineStatus();
  const {
    items: cartItems,
    totalItemsCount,
    subtotalCents,
    addItem,
    replaceCartItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useDeliveryCart();

  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [justAddedPulse, setJustAddedPulse] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState<
    'inicio' | 'cardapio' | 'carrinho' | 'contato'
  >('cardapio');

  const operatingStatus = useMemo(
    () => evaluateOperatingStatus(PASTELARIA_CONFIG),
    []
  );

  // Scoped Service Worker registration strictly under /pastelaria
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('serviceWorker' in navigator) ||
      !window.isSecureContext
    ) {
      return;
    }

    navigator.serviceWorker
      .register('/pastelaria/sw.js', { scope: '/pastelaria' })
      .catch(() => {
        // Silently ignore if SW registration is blocked by host environment
      });
  }, []);

  // Independent Semantic & Local SEO (strictly noindex while demoMode is active)
  const structuredData = useMemo(() => {
    const restaurantEntity: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': ['Restaurant', 'FoodEstablishment'],
      '@id': `${SITE_ORIGIN}/pastelaria#restaurant`,
      name: PASTELARIA_CONFIG.storeName,
      url: `${SITE_ORIGIN}/pastelaria`,
      image: `${SITE_ORIGIN}/images/pastelaria/pastel-hero.webp`,
      servesCuisine: 'Pastelaria Brasileira',
    };

    if (PASTELARIA_CONFIG.whatsappDigits) {
      restaurantEntity.telephone = `+${PASTELARIA_CONFIG.whatsappDigits}`;
    }
    if (PASTELARIA_CONFIG.pickupAddress) {
      restaurantEntity.address = PASTELARIA_CONFIG.pickupAddress;
    }
    if (!PASTELARIA_CONFIG.demoMode) {
      restaurantEntity.hasMenu = {
        '@type': 'Menu',
        name: 'Cardápio Pastelaria Sabor dos Corações',
        hasMenuSection: DEMO_CATEGORIES.map((cat) => ({
          '@type': 'MenuSection',
          name: cat.label,
        })),
      };
    }

    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_ORIGIN}/pastelaria#webpage`,
        url: `${SITE_ORIGIN}/pastelaria`,
        name: 'Pastelaria Sabor dos Corações | Cardápio e Pedidos Online',
        description:
          'Conheça o cardápio da Pastelaria Sabor dos Corações, escolha seus sabores favoritos e faça seu pedido pelo WhatsApp.',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/pastelaria#restaurant` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Pastelaria Sabor dos Corações',
            item: `${SITE_ORIGIN}/pastelaria`,
          },
        ],
      },
      restaurantEntity,
    ];
  }, []);

  useRouteSeo({
    title: 'Pastelaria Sabor dos Corações | Cardápio e Pedidos Online',
    description:
      'Conheça o cardápio da Pastelaria Sabor dos Corações, escolha seus sabores favoritos e faça seu pedido pelo WhatsApp.',
    canonicalPath: '/pastelaria',
    ogImage: '/images/pastelaria/pastel-hero.webp',
    ogType: 'website',
    robotsContent: PASTELARIA_CONFIG.demoMode
      ? 'noindex, nofollow'
      : 'index, follow',
    pastelariaPwa: true,
    structuredData,
  });

  useEffect(() => {
    trackDeliveryEvent('view_item_list', {
      item_list_name: 'cardapio_completo',
      demo_mode: PASTELARIA_CONFIG.demoMode,
    });
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenProduct = (item: MenuItem) => {
    setEditingCartItem(null);
    setSelectedProduct(item);
    trackDeliveryEvent('view_item', {
      value: item.priceCents / 100,
      demo_mode: PASTELARIA_CONFIG.demoMode,
      items: [
        {
          item_id: item.id,
          item_name: item.name,
          item_category: item.categoryId,
          price: item.priceCents / 100,
        },
      ],
    });
  };

  const handleConfirmProductAdd = (payload: {
    productId: string;
    quantity: number;
    selectedCustomizations: SelectedCustomization[];
    notes: string;
    editingCartItemId?: string;
  }) => {
    if (payload.editingCartItemId) {
      replaceCartItem({
        existingCartItemId: payload.editingCartItemId,
        productId: payload.productId,
        quantity: payload.quantity,
        selectedCustomizations: payload.selectedCustomizations,
        notes: payload.notes,
      });
    } else {
      const added = addItem({
        productId: payload.productId,
        quantity: payload.quantity,
        selectedCustomizations: payload.selectedCustomizations,
        notes: payload.notes,
      });
      if (added) {
        trackDeliveryEvent('add_to_cart', {
          value: (added.unitTotalCents * added.quantity) / 100,
          demo_mode: PASTELARIA_CONFIG.demoMode,
          items: [
            {
              item_id: added.productId,
              item_name: added.productName,
              price: added.unitTotalCents / 100,
              quantity: added.quantity,
            },
          ],
        });
      }
    }

    setSelectedProduct(null);
    setEditingCartItem(null);
    setJustAddedPulse(true);
    setTimeout(() => setJustAddedPulse(false), 380);
  };

  const handleOpenCart = () => {
    setActiveBottomTab('carrinho');
    setCartOpen(true);
    trackDeliveryEvent('view_cart', {
      value: subtotalCents / 100,
      demo_mode: PASTELARIA_CONFIG.demoMode,
      items: cartItems.map((i) => ({
        item_id: i.productId,
        item_name: i.productName,
        price: i.unitTotalCents / 100,
        quantity: i.quantity,
      })),
    });
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    const target = cartItems.find((c) => c.cartItemId === cartItemId);
    if (target) {
      trackDeliveryEvent('remove_from_cart', {
        value: (target.unitTotalCents * target.quantity) / 100,
        demo_mode: PASTELARIA_CONFIG.demoMode,
        items: [
          {
            item_id: target.productId,
            item_name: target.productName,
            price: target.unitTotalCents / 100,
            quantity: target.quantity,
          },
        ],
      });
    }
    removeItem(cartItemId);
  };

  const handleEditCartItem = (cartItem: CartItem) => {
    const product = DEMO_MENU_ITEMS.find((p) => p.id === cartItem.productId);
    if (!product) return;
    setCartOpen(false);
    setEditingCartItem(cartItem);
    setSelectedProduct(product);
  };

  return (
    <div
      className={`min-h-screen bg-[#F9F8F6] text-[#141210] ${
        totalItemsCount > 0 ? 'pb-36 md:pb-24' : 'pb-20 md:pb-8'
      }`}
    >
      <PastelariaHeader
        config={PASTELARIA_CONFIG}
        operatingStatus={operatingStatus}
        totalItemsCount={totalItemsCount}
        isOnline={isOnline}
        onOpenCart={handleOpenCart}
        onNavigateHome={() => onNavigate('/')}
        onScrollToSection={scrollToSection}
      />

      <main id="conteudo-principal">
        <PastelariaHero
          onGoToMenu={() => {
            setActiveBottomTab('cardapio');
            scrollToSection('cardapio');
          }}
        />

        <MenuCatalogSection
          categories={DEMO_CATEGORIES}
          items={DEMO_MENU_ITEMS}
          demoMode={PASTELARIA_CONFIG.demoMode}
          onSelectItem={handleOpenProduct}
        />

        <PastelariaStoreInfoSection
          config={PASTELARIA_CONFIG}
          operatingStatus={operatingStatus}
          onNavigateHome={() => onNavigate('/')}
        />
      </main>

      <FloatingConversionBar
        totalItemsCount={totalItemsCount}
        subtotalCents={subtotalCents}
        justAddedPulse={justAddedPulse}
        onOpenCart={handleOpenCart}
      />

      <MobileBottomNav
        activeSection={cartOpen ? 'carrinho' : activeBottomTab}
        totalItemsCount={totalItemsCount}
        onSelectInicio={() => {
          setActiveBottomTab('inicio');
          scrollToSection('pastelaria-topo');
        }}
        onSelectCardapio={() => {
          setActiveBottomTab('cardapio');
          scrollToSection('cardapio');
        }}
        onOpenCart={handleOpenCart}
        onSelectContato={() => {
          setActiveBottomTab('contato');
          scrollToSection('pastelaria-contato');
        }}
      />

      <ProductDetailSheet
        product={selectedProduct}
        editingCartItem={editingCartItem}
        demoMode={PASTELARIA_CONFIG.demoMode}
        onClose={() => {
          setSelectedProduct(null);
          setEditingCartItem(null);
        }}
        onConfirmAdd={handleConfirmProductAdd}
      />

      <CartCheckoutDrawer
        open={cartOpen}
        config={PASTELARIA_CONFIG}
        operatingStatus={operatingStatus}
        items={cartItems}
        subtotalCents={subtotalCents}
        isOnline={isOnline}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onEditItem={handleEditCartItem}
        onClearCart={clearCart}
      />
    </div>
  );
};

export default PastelariaDeliveryPage;

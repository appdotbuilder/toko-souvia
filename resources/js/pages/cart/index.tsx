import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface CartItem {
    id: number;
    quantity: number;
    product_variation: {
        size?: string;
        color?: string;
    } | null;
    product: {
        id: number;
        name: string;
        slug: string;
        price: number;
        images: string[];
        stock: number;
        category: {
            name: string;
        };
    };
}

interface Props {
    cartItems: CartItem[];
    total: number;
    [key: string]: unknown;
}

function formatPrice(price: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);
}

export default function CartIndex({ cartItems, total }: Props) {
    const updateQuantity = (itemId: number, quantity: number) => {
        if (quantity < 1) return;
        
        router.patch(route('cart.update', itemId), {
            quantity: quantity,
        }, {
            preserveScroll: true,
        });
    };

    const removeItem = (itemId: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus produk ini dari keranjang?')) {
            router.delete(route('cart.destroy', itemId), {
                preserveScroll: true,
            });
        }
    };

    const handleCheckout = () => {
        alert('Fitur checkout akan segera tersedia! 🚀');
    };

    return (
        <AppShell>
            <Head title="Keranjang Belanja - Toko Souvia" />

            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                🛒 Keranjang Belanja
                            </h1>
                            <p className="text-gray-600 mt-2">
                                {cartItems.length} produk dalam keranjang
                            </p>
                        </div>
                        <Link
                            href={route('products.index')}
                            className="text-green-600 hover:text-green-700 font-medium"
                        >
                            ← Lanjut Belanja
                        </Link>
                    </div>

                    {cartItems.length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Cart Items */}
                            <div className="lg:col-span-2">
                                <div className="bg-white rounded-lg shadow-sm">
                                    {cartItems.map((item, index) => (
                                        <div 
                                            key={item.id} 
                                            className={`p-6 ${
                                                index !== cartItems.length - 1 ? 'border-b border-gray-200' : ''
                                            }`}
                                        >
                                            <div className="flex items-start space-x-4">
                                                {/* Product Image */}
                                                <Link
                                                    href={route('products.show', item.product.slug)}
                                                    className="flex-shrink-0"
                                                >
                                                    <img
                                                        src={item.product.images[0]}
                                                        alt={item.product.name}
                                                        className="w-20 h-20 object-cover rounded-lg"
                                                    />
                                                </Link>

                                                {/* Product Info */}
                                                <div className="flex-1 min-w-0">
                                                    <Link
                                                        href={route('products.show', item.product.slug)}
                                                        className="text-sm text-green-600 font-medium hover:text-green-700"
                                                    >
                                                        {item.product.category.name}
                                                    </Link>
                                                    <h3 className="text-lg font-semibold text-gray-900 mt-1 line-clamp-2">
                                                        {item.product.name}
                                                    </h3>
                                                    
                                                    {/* Variations */}
                                                    {item.product_variation && (
                                                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                                                            {item.product_variation.size && (
                                                                <span>Ukuran: {item.product_variation.size}</span>
                                                            )}
                                                            {item.product_variation.color && (
                                                                <span>Warna: {item.product_variation.color}</span>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div className="mt-4 flex items-center justify-between">
                                                        {/* Quantity Controls */}
                                                        <div className="flex items-center">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="px-3 py-1 border border-gray-300 rounded-l-md hover:bg-gray-50"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="px-4 py-1 border-t border-b border-gray-300 bg-gray-50">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                disabled={item.quantity >= item.product.stock}
                                                                className="px-3 py-1 border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed"
                                                            >
                                                                +
                                                            </button>
                                                        </div>

                                                        {/* Price */}
                                                        <div className="text-right">
                                                            <p className="text-lg font-bold text-green-600">
                                                                {formatPrice(item.product.price * item.quantity)}
                                                            </p>
                                                            <p className="text-sm text-gray-500">
                                                                {formatPrice(item.product.price)} / item
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* Stock Warning */}
                                                    {item.quantity >= item.product.stock && (
                                                        <p className="text-sm text-red-600 mt-2">
                                                            ⚠️ Stok terbatas ({item.product.stock} tersisa)
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Remove Button */}
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-gray-400 hover:text-red-600 ml-4"
                                                    title="Hapus dari keranjang"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                        📊 Ringkasan Pesanan
                                    </h2>
                                    
                                    <div className="space-y-3 mb-6">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">
                                                Subtotal ({cartItems.length} produk)
                                            </span>
                                            <span className="font-medium">
                                                {formatPrice(total)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Ongkos Kirim</span>
                                            <span className="text-green-600 font-medium">GRATIS</span>
                                        </div>
                                        <div className="border-t border-gray-200 pt-3">
                                            <div className="flex justify-between">
                                                <span className="text-lg font-semibold text-gray-900">Total</span>
                                                <span className="text-xl font-bold text-green-600">
                                                    {formatPrice(total)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleCheckout}
                                        className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-all transform hover:scale-105"
                                    >
                                        💳 Checkout Sekarang
                                    </button>

                                    <div className="mt-4 text-center">
                                        <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                                            <span>💳 Transfer Bank</span>
                                            <span>📱 QRIS</span>
                                            <span>🚚 COD</span>
                                        </div>
                                    </div>

                                    {/* Shopping Benefits */}
                                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                                        <h3 className="font-medium text-green-800 mb-2">🎯 Keuntungan Belanja di Toko Souvia:</h3>
                                        <ul className="text-sm text-green-700 space-y-1">
                                            <li>✅ Produk 100% Original</li>
                                            <li>✅ Gratis Ongkir ke Seluruh Indonesia</li>
                                            <li>✅ Garansi Uang Kembali</li>
                                            <li>✅ Customer Service 24/7</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Empty Cart */
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🛒</div>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                                Keranjang Belanja Kosong
                            </h2>
                            <p className="text-gray-600 mb-8">
                                Belum ada produk yang ditambahkan ke keranjang Anda
                            </p>
                            <div className="space-y-4">
                                <Link
                                    href={route('products.index')}
                                    className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105"
                                >
                                    🛍️ Mulai Berbelanja
                                </Link>
                                <div className="flex items-center justify-center space-x-6 text-gray-500">
                                    <Link 
                                        href={route('home')} 
                                        className="hover:text-green-600"
                                    >
                                        🏠 Beranda
                                    </Link>
                                    <Link 
                                        href={route('products.index', { category: 'fashion-wanita' })} 
                                        className="hover:text-green-600"
                                    >
                                        👗 Fashion Wanita
                                    </Link>
                                    <Link 
                                        href={route('products.index', { category: 'fashion-pria' })} 
                                        className="hover:text-green-600"
                                    >
                                        👔 Fashion Pria
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}
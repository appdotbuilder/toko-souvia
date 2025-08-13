import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    original_price: number | null;
    images: string[];
    category: {
        name: string;
    };
}

interface Review {
    id: number;
    rating: number;
    comment: string;
    customer: {
        name: string;
    };
    product: {
        name: string;
    };
}

interface Category {
    id: number;
    name: string;
    slug: string;
    products_count: number;
}

interface Props {
    featuredProducts: Product[];
    featuredReviews: Review[];
    categories: Category[];
    [key: string]: unknown;
}

function formatPrice(price: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);
}

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`h-4 w-4 ${
                        star <= rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function Welcome({ featuredProducts, featuredReviews, categories }: Props) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Toko Souvia - Fashion & Lifestyle">
                <meta
                    name="description"
                    content="Toko Souvia menyediakan produk fashion dan lifestyle berkualitas dengan harga terjangkau. Belanja mudah, aman, dan terpercaya."
                />
            </Head>

            <div className="min-h-screen bg-gradient-to-br from-green-50 via-purple-50 to-green-50">
                {/* Header */}
                <header className="border-b border-green-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="rounded-lg bg-gradient-to-r from-green-400 to-purple-400 p-2">
                                    <span className="text-lg font-bold text-white">🛍️</span>
                                </div>
                                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-purple-600 bg-clip-text text-transparent">
                                    Toko Souvia
                                </h1>
                            </div>

                            <nav className="flex items-center space-x-4">
                                <Link
                                    href={route('products.index')}
                                    className="text-gray-700 hover:text-green-600 font-medium"
                                >
                                    Produk
                                </Link>
                                <Link
                                    href={route('cart.index')}
                                    className="text-gray-700 hover:text-green-600 font-medium flex items-center space-x-1"
                                >
                                    <span>🛒</span>
                                    <span>Keranjang</span>
                                </Link>
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="rounded-full bg-gradient-to-r from-green-500 to-purple-500 px-4 py-2 text-white font-medium hover:from-green-600 hover:to-purple-600 transition-all"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <div className="flex items-center space-x-2">
                                        <Link
                                            href={route('login')}
                                            className="text-gray-700 hover:text-green-600 font-medium"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="rounded-full bg-gradient-to-r from-green-500 to-purple-500 px-4 py-2 text-white font-medium hover:from-green-600 hover:to-purple-600 transition-all"
                                        >
                                            Daftar
                                        </Link>
                                    </div>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            <span className="bg-gradient-to-r from-green-600 to-purple-600 bg-clip-text text-transparent">
                                🌟 Toko Souvia
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 mb-8">
                            Fashion & Lifestyle Berkualitas untuk Hidup yang Lebih Stylish ✨
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={route('products.index')}
                                className="rounded-full bg-gradient-to-r from-green-500 to-green-600 px-8 py-4 text-white font-semibold text-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all shadow-lg"
                            >
                                🛍️ Belanja Sekarang
                            </Link>
                            <Link
                                href="#featured"
                                className="rounded-full border-2 border-purple-300 px-8 py-4 text-purple-600 font-semibold text-lg hover:bg-purple-50 transition-all"
                            >
                                ⭐ Lihat Produk Unggulan
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-16 bg-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                💎 Mengapa Memilih Toko Souvia?
                            </h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-lg transition-all">
                                <div className="text-4xl mb-4">🚚</div>
                                <h3 className="text-xl font-semibold mb-2">Pengiriman Cepat</h3>
                                <p className="text-gray-600">
                                    Pengiriman kilat ke seluruh Indonesia dengan packaging yang aman dan rapi
                                </p>
                            </div>
                            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-all">
                                <div className="text-4xl mb-4">✅</div>
                                <h3 className="text-xl font-semibold mb-2">Kualitas Terjamin</h3>
                                <p className="text-gray-600">
                                    Produk berkualitas tinggi dengan harga terjangkau, 100% original dan bergaransi
                                </p>
                            </div>
                            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-purple-50 hover:shadow-lg transition-all">
                                <div className="text-4xl mb-4">💳</div>
                                <h3 className="text-xl font-semibold mb-2">Pembayaran Mudah</h3>
                                <p className="text-gray-600">
                                    Transfer bank, QRIS, dan COD - pilih metode pembayaran yang paling nyaman
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories Section */}
                <section className="py-16 bg-gradient-to-br from-green-50 to-purple-50">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                🏪 Kategori Produk
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={route('products.index', { category: category.slug })}
                                    className="group p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all transform hover:scale-105"
                                >
                                    <div className="text-center">
                                        <div className="text-3xl mb-2">
                                            {category.name === 'Fashion Wanita' && '👗'}
                                            {category.name === 'Fashion Pria' && '👔'}
                                            {category.name === 'Aksesoris' && '💎'}
                                            {category.name === 'Tas & Dompet' && '👜'}
                                            {category.name === 'Sepatu' && '👟'}
                                            {category.name === 'Kecantikan' && '💄'}
                                        </div>
                                        <h3 className="font-semibold text-gray-900 group-hover:text-green-600">
                                            {category.name}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {category.products_count} produk
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured Products Section */}
                <section id="featured" className="py-16 bg-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                ⭐ Produk Unggulan
                            </h2>
                            <p className="text-lg text-gray-600">
                                Pilihan terbaik dengan kualitas premium dan harga terjangkau
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredProducts.map((product) => (
                                <Link
                                    key={product.id}
                                    href={route('products.show', product.slug)}
                                    className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all transform hover:scale-105 overflow-hidden border border-gray-100"
                                >
                                    <div className="relative">
                                        <img
                                            src={product.images[0]}
                                            alt={product.name}
                                            className="w-full h-48 object-cover"
                                        />
                                        {product.original_price && (
                                            <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                                                SALE
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <p className="text-xs text-green-600 font-medium mb-1">
                                            {product.category.name}
                                        </p>
                                        <h3 className="font-semibold text-gray-900 group-hover:text-green-600 mb-2 line-clamp-2">
                                            {product.name}
                                        </h3>
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg font-bold text-green-600">
                                                {formatPrice(product.price)}
                                            </span>
                                            {product.original_price && (
                                                <span className="text-sm text-gray-500 line-through">
                                                    {formatPrice(product.original_price)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <Link
                                href={route('products.index')}
                                className="inline-flex items-center px-6 py-3 border border-green-300 rounded-full text-green-700 font-medium hover:bg-green-50 transition-all"
                            >
                                Lihat Semua Produk →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section className="py-16 bg-gradient-to-br from-green-50 to-purple-50">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                💬 Testimoni Pelanggan
                            </h2>
                            <p className="text-lg text-gray-600">
                                Apa kata pelanggan tentang Toko Souvia?
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {featuredReviews.map((review) => (
                                <div
                                    key={review.id}
                                    className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
                                >
                                    <div className="flex items-center mb-4">
                                        <StarRating rating={review.rating} />
                                        <span className="ml-2 text-sm text-gray-600">
                                            {review.rating}/5
                                        </span>
                                    </div>
                                    <p className="text-gray-700 mb-4 line-clamp-3">
                                        "{review.comment}"
                                    </p>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            {review.customer.name}
                                        </p>
                                        <p className="text-sm text-green-600">
                                            {review.product.name}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 bg-gradient-to-r from-green-600 to-purple-600">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            🎯 Siap Berbelanja di Toko Souvia?
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Dapatkan produk fashion dan lifestyle terbaik dengan harga terjangkau!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={route('products.index')}
                                className="rounded-full bg-white px-8 py-4 text-green-600 font-semibold text-lg hover:bg-green-50 transform hover:scale-105 transition-all shadow-lg"
                            >
                                🛍️ Mulai Belanja
                            </Link>
                            {!auth.user && (
                                <Link
                                    href={route('register')}
                                    className="rounded-full border-2 border-white px-8 py-4 text-white font-semibold text-lg hover:bg-white/10 transition-all"
                                >
                                    📝 Daftar Sekarang
                                </Link>
                            )}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-4 gap-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="rounded-lg bg-gradient-to-r from-green-400 to-purple-400 p-2">
                                        <span className="text-lg font-bold text-white">🛍️</span>
                                    </div>
                                    <h3 className="text-xl font-bold">Toko Souvia</h3>
                                </div>
                                <p className="text-gray-400">
                                    Fashion & lifestyle berkualitas untuk hidup yang lebih stylish.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-4">Produk</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><Link href={route('products.index')} className="hover:text-white">Semua Produk</Link></li>
                                    <li><Link href={route('products.index', { category: 'fashion-wanita' })} className="hover:text-white">Fashion Wanita</Link></li>
                                    <li><Link href={route('products.index', { category: 'fashion-pria' })} className="hover:text-white">Fashion Pria</Link></li>
                                    <li><Link href={route('products.index', { category: 'aksesoris' })} className="hover:text-white">Aksesoris</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-4">Bantuan</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white">Cara Berbelanja</a></li>
                                    <li><a href="#" className="hover:text-white">Metode Pembayaran</a></li>
                                    <li><a href="#" className="hover:text-white">Kebijakan Pengembalian</a></li>
                                    <li><a href="#" className="hover:text-white">FAQ</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-4">Kontak</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li>📧 hello@tokosouvia.com</li>
                                    <li>📱 +62 812-3456-7890</li>
                                    <li>📍 Jakarta, Indonesia</li>
                                    <li className="flex space-x-4 mt-4">
                                        <span>📘</span>
                                        <span>📷</span>
                                        <span>🐦</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                            <p>&copy; 2024 Toko Souvia. All rights reserved. Made with ❤️</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
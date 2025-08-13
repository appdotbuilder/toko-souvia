import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    original_price: number | null;
    images: string[];
    stock: number;
    category: {
        name: string;
    };
}

interface Category {
    id: number;
    name: string;
    slug: string;
    products_count: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface ProductsData {
    data: Product[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface Props {
    products: ProductsData;
    categories: Category[];
    filters: {
        category?: string;
        search?: string;
        sort: string;
    };
    [key: string]: unknown;
}

function formatPrice(price: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);
}

export default function ProductsIndex({ products, categories, filters }: Props) {
    const handleFilterChange = (filterType: string, value: string) => {
        router.get(route('products.index'), {
            ...filters,
            [filterType]: value === 'all' ? '' : value,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const search = formData.get('search') as string;
        
        router.get(route('products.index'), {
            ...filters,
            search: search || '',
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppShell>
            <Head title="Katalog Produk - Toko Souvia" />

            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white shadow-sm">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">
                                    🛍️ Katalog Produk
                                </h1>
                                <p className="text-gray-600 mt-2">
                                    Temukan produk fashion dan lifestyle terbaik
                                </p>
                            </div>
                            <Link
                                href={route('home')}
                                className="text-green-600 hover:text-green-700 font-medium"
                            >
                                ← Kembali ke Beranda
                            </Link>
                        </div>

                        {/* Search Bar */}
                        <form onSubmit={handleSearch} className="mb-6">
                            <div className="relative max-w-md">
                                <input
                                    type="text"
                                    name="search"
                                    defaultValue={filters.search || ''}
                                    placeholder="Cari produk..."
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                                    <span>🔍</span>
                                </div>
                                <button
                                    type="submit"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-green-600 hover:text-green-700"
                                >
                                    Cari
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar Filters */}
                        <div className="lg:w-64 flex-shrink-0">
                            <div className="bg-white p-6 rounded-lg shadow-sm">
                                <h3 className="font-semibold text-gray-900 mb-4">Filter Produk</h3>
                                
                                {/* Category Filter */}
                                <div className="mb-6">
                                    <h4 className="font-medium text-gray-700 mb-3">Kategori</h4>
                                    <div className="space-y-2">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="category"
                                                value="all"
                                                checked={!filters.category}
                                                onChange={(e) => handleFilterChange('category', e.target.value)}
                                                className="text-green-600 focus:ring-green-500"
                                            />
                                            <span className="ml-2 text-sm">Semua Kategori</span>
                                        </label>
                                        {categories.map((category) => (
                                            <label key={category.id} className="flex items-center">
                                                <input
                                                    type="radio"
                                                    name="category"
                                                    value={category.slug}
                                                    checked={filters.category === category.slug}
                                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                                    className="text-green-600 focus:ring-green-500"
                                                />
                                                <span className="ml-2 text-sm">
                                                    {category.name} ({category.products_count})
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Sort Filter */}
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-3">Urutkan</h4>
                                    <select
                                        value={filters.sort}
                                        onChange={(e) => handleFilterChange('sort', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    >
                                        <option value="latest">Terbaru</option>
                                        <option value="name">Nama A-Z</option>
                                        <option value="price_low">Harga Terendah</option>
                                        <option value="price_high">Harga Tertinggi</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-gray-600">
                                    Menampilkan {products.data.length} dari {products.total} produk
                                </p>
                            </div>

                            {products.data.length > 0 ? (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                                        {products.data.map((product) => (
                                            <Link
                                                key={product.id}
                                                href={route('products.show', product.slug)}
                                                className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all transform hover:scale-105 overflow-hidden border border-gray-100"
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
                                                    {product.stock === 0 && (
                                                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                                            <span className="text-white font-semibold">
                                                                Habis
                                                            </span>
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
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="text-lg font-bold text-green-600">
                                                            {formatPrice(product.price)}
                                                        </span>
                                                        {product.original_price && (
                                                            <span className="text-sm text-gray-500 line-through">
                                                                {formatPrice(product.original_price)}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-gray-500">
                                                        Stok: {product.stock > 0 ? product.stock : 'Habis'}
                                                    </p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    {/* Pagination */}
                                    {products.last_page > 1 && (
                                        <div className="flex items-center justify-center space-x-1">
                                            {products.links.map((link, index) => (
                                                <div key={index}>
                                                    {link.url ? (
                                                        <Link
                                                            href={link.url}
                                                            className={`px-3 py-2 text-sm rounded-md ${
                                                                link.active
                                                                    ? 'bg-green-600 text-white'
                                                                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                                                            }`}
                                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                                        />
                                                    ) : (
                                                        <span
                                                            className="px-3 py-2 text-sm text-gray-400"
                                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                                        />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">🔍</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        Produk tidak ditemukan
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Coba ubah filter atau kata kunci pencarian
                                    </p>
                                    <button
                                        onClick={() => router.get(route('products.index'))}
                                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                                    >
                                        Reset Filter
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}
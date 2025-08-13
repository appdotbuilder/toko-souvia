import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: number;
    original_price: number | null;
    images: string[];
    stock: number;
    shipped_from: string;
    weight: number;
    variations: {
        size?: string[];
        color?: string[];
    } | null;
    category: {
        name: string;
        slug: string;
    };
    reviews: Review[];
}

interface Review {
    id: number;
    rating: number;
    comment: string;
    is_verified: boolean;
    created_at: string;
    customer: {
        name: string;
    };
}

interface RelatedProduct {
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

interface Props {
    product: Product;
    relatedProducts: RelatedProduct[];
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

export default function ProductShow({ product, relatedProducts }: Props) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedVariations, setSelectedVariations] = useState<{[key: string]: string}>({});
    const [quantity, setQuantity] = useState(1);

    const averageRating = product.reviews.length > 0 
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
        : 0;

    const handleVariationChange = (type: string, value: string) => {
        setSelectedVariations(prev => ({
            ...prev,
            [type]: value
        }));
    };

    const handleAddToCart = () => {
        router.post(route('cart.store'), {
            product_id: product.id,
            quantity: quantity,
            product_variation: selectedVariations,
        }, {
            preserveScroll: true,
        });
    };

    const canAddToCart = product.stock > 0 && 
        (!product.variations || 
         (product.variations.size ? selectedVariations.size : true) &&
         (product.variations.color ? selectedVariations.color : true));

    return (
        <AppShell>
            <Head title={`${product.name} - Toko Souvia`}>
                <meta name="description" content={product.description} />
            </Head>

            <div className="min-h-screen bg-gray-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                    {/* Breadcrumb */}
                    <nav className="flex mb-8" aria-label="Breadcrumb">
                        <ol className="flex items-center space-x-4">
                            <li>
                                <Link href={route('home')} className="text-gray-500 hover:text-gray-700">
                                    Beranda
                                </Link>
                            </li>
                            <li className="flex items-center">
                                <span className="mx-2 text-gray-400">›</span>
                                <Link href={route('products.index')} className="text-gray-500 hover:text-gray-700">
                                    Produk
                                </Link>
                            </li>
                            <li className="flex items-center">
                                <span className="mx-2 text-gray-400">›</span>
                                <Link 
                                    href={route('products.index', { category: product.category.slug })} 
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    {product.category.name}
                                </Link>
                            </li>
                            <li className="flex items-center">
                                <span className="mx-2 text-gray-400">›</span>
                                <span className="text-gray-900 font-medium">{product.name}</span>
                            </li>
                        </ol>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                        {/* Product Images */}
                        <div>
                            <div className="bg-white rounded-lg p-4 mb-4">
                                <img
                                    src={product.images[selectedImage]}
                                    alt={product.name}
                                    className="w-full h-96 object-cover rounded-lg"
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`bg-white p-2 rounded-lg border-2 ${
                                            selectedImage === index ? 'border-green-500' : 'border-gray-200'
                                        }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${product.name} ${index + 1}`}
                                            className="w-full h-16 object-cover rounded"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div>
                            <div className="bg-white rounded-lg p-6">
                                <p className="text-sm text-green-600 font-medium mb-2">
                                    {product.category.name}
                                </p>
                                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                                    {product.name}
                                </h1>

                                {/* Rating */}
                                {product.reviews.length > 0 && (
                                    <div className="flex items-center mb-4">
                                        <StarRating rating={Math.round(averageRating)} />
                                        <span className="ml-2 text-sm text-gray-600">
                                            {averageRating.toFixed(1)} ({product.reviews.length} ulasan)
                                        </span>
                                    </div>
                                )}

                                {/* Price */}
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-3xl font-bold text-green-600">
                                            {formatPrice(product.price)}
                                        </span>
                                        {product.original_price && (
                                            <span className="text-lg text-gray-500 line-through">
                                                {formatPrice(product.original_price)}
                                            </span>
                                        )}
                                    </div>
                                    {product.original_price && (
                                        <div className="inline-block bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                                            Hemat {formatPrice(product.original_price - product.price)}
                                        </div>
                                    )}
                                </div>

                                {/* Product Details */}
                                <div className="mb-6 space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Stok:</span>
                                        <span className={product.stock > 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                            {product.stock > 0 ? `${product.stock} tersedia` : 'Habis'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Dikirim dari:</span>
                                        <span className="font-medium">{product.shipped_from}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Berat:</span>
                                        <span className="font-medium">{product.weight} kg</span>
                                    </div>
                                </div>

                                {/* Variations */}
                                {product.variations && (
                                    <div className="mb-6">
                                        {product.variations.size && (
                                            <div className="mb-4">
                                                <h3 className="font-medium text-gray-900 mb-2">Ukuran:</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {product.variations.size.map((size) => (
                                                        <button
                                                            key={size}
                                                            onClick={() => handleVariationChange('size', size)}
                                                            className={`px-3 py-2 border rounded-md text-sm font-medium ${
                                                                selectedVariations.size === size
                                                                    ? 'border-green-500 bg-green-50 text-green-600'
                                                                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                                                            }`}
                                                        >
                                                            {size}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {product.variations.color && (
                                            <div className="mb-4">
                                                <h3 className="font-medium text-gray-900 mb-2">Warna:</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {product.variations.color.map((color) => (
                                                        <button
                                                            key={color}
                                                            onClick={() => handleVariationChange('color', color)}
                                                            className={`px-3 py-2 border rounded-md text-sm font-medium ${
                                                                selectedVariations.color === color
                                                                    ? 'border-green-500 bg-green-50 text-green-600'
                                                                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                                                            }`}
                                                        >
                                                            {color}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Quantity */}
                                <div className="mb-6">
                                    <h3 className="font-medium text-gray-900 mb-2">Jumlah:</h3>
                                    <div className="flex items-center">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="px-3 py-2 border border-gray-300 rounded-l-md hover:bg-gray-50"
                                        >
                                            -
                                        </button>
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                            className="w-16 px-3 py-2 border-t border-b border-gray-300 text-center"
                                            min="1"
                                            max={product.stock}
                                        />
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            className="px-3 py-2 border border-gray-300 rounded-r-md hover:bg-gray-50"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* Add to Cart */}
                                <div className="space-y-3">
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={!canAddToCart}
                                        className={`w-full py-3 px-6 rounded-lg font-medium text-lg ${
                                            canAddToCart
                                                ? 'bg-green-600 text-white hover:bg-green-700'
                                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                    >
                                        {product.stock > 0 ? '🛒 Tambah ke Keranjang' : 'Stok Habis'}
                                    </button>
                                    <Link
                                        href={route('cart.index')}
                                        className="w-full block py-3 px-6 border border-green-600 text-green-600 rounded-lg font-medium text-lg text-center hover:bg-green-50"
                                    >
                                        📦 Lihat Keranjang
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Description */}
                    <div className="bg-white rounded-lg p-6 mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 Deskripsi Produk</h2>
                        <div className="prose max-w-none">
                            {product.description.split('\n').map((paragraph, index) => (
                                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Reviews */}
                    {product.reviews.length > 0 && (
                        <div className="bg-white rounded-lg p-6 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">⭐ Ulasan Pelanggan</h2>
                            <div className="space-y-6">
                                {product.reviews.slice(0, 5).map((review) => (
                                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-3">
                                                <h4 className="font-medium text-gray-900">
                                                    {review.customer.name}
                                                </h4>
                                                {review.is_verified && (
                                                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                                                        ✓ Terverifikasi
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-sm text-gray-500">
                                                {new Date(review.created_at).toLocaleDateString('id-ID')}
                                            </span>
                                        </div>
                                        <div className="mb-2">
                                            <StarRating rating={review.rating} />
                                        </div>
                                        <p className="text-gray-700">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div className="bg-white rounded-lg p-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">🔗 Produk Terkait</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {relatedProducts.map((relatedProduct) => (
                                    <Link
                                        key={relatedProduct.id}
                                        href={route('products.show', relatedProduct.slug)}
                                        className="group bg-gray-50 rounded-lg p-4 hover:shadow-md transition-all"
                                    >
                                        <img
                                            src={relatedProduct.images[0]}
                                            alt={relatedProduct.name}
                                            className="w-full h-32 object-cover rounded-lg mb-3"
                                        />
                                        <h3 className="font-medium text-gray-900 group-hover:text-green-600 mb-2 line-clamp-2">
                                            {relatedProduct.name}
                                        </h3>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-green-600">
                                                {formatPrice(relatedProduct.price)}
                                            </span>
                                            {relatedProduct.original_price && (
                                                <span className="text-sm text-gray-500 line-through">
                                                    {formatPrice(relatedProduct.original_price)}
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}
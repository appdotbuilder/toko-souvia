<?php

namespace Database\Factories;

use App\Models\Customer;
use App\Models\Product;
use App\Models\Order;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Review>
 */
class ReviewFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $comments = [
            'Produk sangat bagus, sesuai dengan ekspektasi. Pengiriman cepat dan packing rapi.',
            'Kualitas barang mantap! Recommended banget untuk yang mau beli.',
            'Barang sampai dengan selamat, sesuai foto. Seller responsif dan ramah.',
            'Produk berkualitas tinggi, worth it untuk harganya. Akan order lagi.',
            'Sangat puas dengan pembelian ini. Barang original dan pengiriman kilat.',
            'Produk sesuai deskripsi, packaging aman. Terima kasih seller!',
            'Kualitas produk bagus sekali, tidak ada yang cacat. Highly recommended.',
            'Barang tiba dalam kondisi perfect, sesuai gambar di toko online.',
            'Pelayanan memuaskan, barang berkualitas. Pasti akan langganan di sini.',
            'Produk original, kualitas terjamin. Pengalaman berbelanja yang menyenangkan.',
        ];

        return [
            'product_id' => Product::factory(),
            'customer_id' => Customer::factory(),
            'order_id' => null,
            'rating' => fake()->numberBetween(3, 5),
            'comment' => fake()->randomElement($comments),
            'images' => fake()->boolean(30) ? [
                'https://picsum.photos/300/300?random=' . fake()->numberBetween(5000, 6000),
                'https://picsum.photos/300/300?random=' . fake()->numberBetween(6001, 7000),
            ] : null,
            'is_verified' => fake()->boolean(80),
            'is_featured' => fake()->boolean(15),
        ];
    }

    /**
     * Indicate that the review is featured.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
            'rating' => 5,
        ]);
    }
}
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained()->onDelete('cascade');
            $table->string('name')->comment('Product name');
            $table->string('slug')->unique()->comment('URL-friendly product name');
            $table->text('description')->comment('Product description');
            $table->decimal('price', 12, 2)->comment('Product price');
            $table->decimal('original_price', 12, 2)->nullable()->comment('Original price before discount');
            $table->integer('stock')->default(0)->comment('Available stock quantity');
            $table->string('sku')->unique()->comment('Stock Keeping Unit');
            $table->string('status')->default('active')->comment('Product status: active, inactive');
            $table->json('images')->nullable()->comment('Product image paths');
            $table->string('shipped_from')->nullable()->comment('Shipping origin location');
            $table->decimal('weight', 8, 2)->nullable()->comment('Product weight in kg');
            $table->json('variations')->nullable()->comment('Product variations (size, color, etc.)');
            $table->boolean('is_featured')->default(false)->comment('Featured product flag');
            $table->timestamps();
            
            $table->index('category_id');
            $table->index('slug');
            $table->index('status');
            $table->index('is_featured');
            $table->index(['status', 'is_featured']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
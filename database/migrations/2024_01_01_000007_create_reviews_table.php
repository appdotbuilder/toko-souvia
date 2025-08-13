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
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->foreignId('customer_id')->constrained()->onDelete('cascade');
            $table->foreignId('order_id')->nullable()->constrained()->onDelete('cascade');
            $table->integer('rating')->comment('Review rating (1-5)');
            $table->text('comment')->nullable()->comment('Review comment');
            $table->json('images')->nullable()->comment('Review image paths');
            $table->boolean('is_verified')->default(false)->comment('Verified purchase flag');
            $table->boolean('is_featured')->default(false)->comment('Featured review flag');
            $table->timestamps();
            
            $table->index('product_id');
            $table->index('customer_id');
            $table->index('rating');
            $table->index('is_verified');
            $table->index('is_featured');
            $table->index(['product_id', 'rating']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
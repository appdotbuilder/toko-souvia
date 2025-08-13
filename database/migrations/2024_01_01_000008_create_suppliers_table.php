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
        Schema::create('suppliers', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Supplier name');
            $table->string('email')->unique()->comment('Supplier email');
            $table->string('phone')->nullable()->comment('Supplier phone number');
            $table->text('address')->nullable()->comment('Supplier address');
            $table->string('contact_person')->nullable()->comment('Contact person name');
            $table->enum('status', ['active', 'inactive'])->default('active')->comment('Supplier status');
            $table->text('notes')->nullable()->comment('Additional notes');
            $table->timestamps();
            
            $table->index('email');
            $table->index('status');
            $table->index('name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('suppliers');
    }
};
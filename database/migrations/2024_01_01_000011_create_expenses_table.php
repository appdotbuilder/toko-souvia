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
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->string('description')->comment('Expense description');
            $table->decimal('amount', 12, 2)->comment('Expense amount');
            $table->string('category')->comment('Expense category');
            $table->date('expense_date')->comment('Expense date');
            $table->text('notes')->nullable()->comment('Additional notes');
            $table->string('receipt_image')->nullable()->comment('Receipt image path');
            $table->timestamps();
            
            $table->index('expense_date');
            $table->index('category');
            $table->index(['category', 'expense_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('expenses');
    }
};
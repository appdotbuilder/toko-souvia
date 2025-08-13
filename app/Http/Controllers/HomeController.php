<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Review;
use App\Models\Category;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page.
     */
    public function index()
    {
        $featuredProducts = Product::with(['category', 'reviews'])
            ->active()
            ->featured()
            ->take(8)
            ->get();

        $featuredReviews = Review::with(['customer', 'product'])
            ->featured()
            ->take(6)
            ->latest()
            ->get();

        $categories = Category::withCount('products')
            ->take(6)
            ->get();

        return Inertia::render('welcome', [
            'featuredProducts' => $featuredProducts,
            'featuredReviews' => $featuredReviews,
            'categories' => $categories,
        ]);
    }
}
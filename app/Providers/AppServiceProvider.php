<?php

namespace App\Providers;

use App\Http\Controllers\CommunityChatController;
use App\Models\Company;
use App\Models\School;
use App\Models\University;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        View::composer('partials.navbar', function ($view) {
            if (Auth::check()) {
                /** @var User $user */
                $user = Auth::user();
                $summary = CommunityChatController::getUserChatSummary($user);
                $view->with('navbarChatSummary', $summary);

                // Ambil logo institusi berdasarkan role agar tampil di navbar (cache singkat)
                $navbarLogoUrl = Cache::remember(
                    "navbar_logo:{$user->id}:{$user->role}",
                    now()->addMinutes(5),
                    function () use ($user) {
                        return match ($user->role) {
                            'school' => School::where('user_id', $user->id)->value('logo_url'),
                            'company' => Company::where('user_id', $user->id)->value('logo_url'),
                            'university' => University::where('user_id', $user->id)->value('logo_url'),
                            default => null,
                        };
                    }
                );
                $view->with('navbarLogoUrl', $navbarLogoUrl ?? $user->avatar_url);
            } else {
                $view->with('navbarChatSummary', [
                    'communities' => [],
                    'total_unread_count' => 0,
                    'all_chat_url' => route('community.index'),
                ]);
                $view->with('navbarLogoUrl', null);
            }
        });
    }
}

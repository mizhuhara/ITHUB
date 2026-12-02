@php
    $curr = (int) $paginator->currentPage();
    $last = max(1, (int) $paginator->lastPage());
    $windowStart = (int) (floor(($curr - 1) / 3) * 3 + 1);
    $windowEnd = min($windowStart + 2, $last);
@endphp

<div class="p-4 sm:p-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
    <div class="text-[13px] text-slate-500 text-center sm:text-left">
        Showing <span class="font-semibold text-slate-800">{{ $paginator->firstItem() ?? 0 }}-{{ $paginator->lastItem() ?? 0 }}</span> of <span class="font-semibold text-slate-800">{{ $paginator->total() }}</span> {{ $label ?? 'items' }}
    </div>

    <div class="flex flex-wrap items-center justify-center gap-1.5 text-[13.5px]">
        {{-- Previous Link --}}
        @if ($paginator->onFirstPage())
            <span class="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-100 text-slate-300 cursor-not-allowed select-none" aria-disabled="true">‹</span>
        @else
            <a href="{{ $paginator->previousPageUrl() }}" class="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition" aria-label="Sebelumnya">‹</a>
        @endif

        {{-- Page Number Links (3 per window) --}}
        @for ($page = $windowStart; $page <= $windowEnd; $page++)
            @if ($page === $curr)
                <span class="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-600 text-white font-bold shadow-xs select-none" aria-current="page">{{ $page }}</span>
            @else
                <a href="{{ $paginator->url($page) }}" class="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition">{{ $page }}</a>
            @endif
        @endfor

        {{-- Next Link --}}
        @if ($paginator->hasMorePages())
            <a href="{{ $paginator->nextPageUrl() }}" class="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition" aria-label="Selanjutnya">›</a>
        @else
            <span class="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-100 text-slate-300 cursor-not-allowed select-none" aria-disabled="true">›</span>
        @endif
    </div>
</div>

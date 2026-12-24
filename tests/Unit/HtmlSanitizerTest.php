<?php

namespace Tests\Unit;

use App\Support\HtmlSanitizer;
use PHPUnit\Framework\TestCase;

class HtmlSanitizerTest extends TestCase
{
    public function test_strips_script_and_event_handlers(): void
    {
        $dirty = '<p onclick="alert(1)">Hello</p><script>alert(2)</script><img src="x" onerror="alert(3)">';
        $clean = HtmlSanitizer::clean($dirty);

        $this->assertStringContainsString('<p>Hello</p>', $clean);
        $this->assertStringNotContainsString('<script', $clean);
        $this->assertStringNotContainsString('alert(1)', $clean);
        $this->assertStringNotContainsString('alert(2)', $clean);
        $this->assertStringNotContainsString('onerror', $clean);
    }

    public function test_strips_javascript_urls_and_keeps_safe_links(): void
    {
        $dirty = '<a href="javascript:alert(1)">Bad</a><a href="https://example.com" target="_blank">Good</a>';
        $clean = HtmlSanitizer::clean($dirty);

        $this->assertStringNotContainsString('javascript:', $clean);
        $this->assertStringContainsString('href="https://example.com"', $clean);
        $this->assertStringContainsString('rel="noopener noreferrer"', $clean);
    }
}

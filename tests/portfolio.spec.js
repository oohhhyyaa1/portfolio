const { test, expect } = require("@playwright/test");

const BASE = "http://127.0.0.1:4173";

async function revealPageForScreenshot(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const targets = [...document.querySelectorAll(".project, .timeline-item, .stack-group, #connect")];
    for (const target of targets) {
      target.scrollIntoView({ block: "center", behavior: "instant" });
      await new Promise(resolve => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1000);
}

test.beforeEach(async ({ page }) => {
  await page.goto(BASE, { waitUntil: "networkidle" });
  await expect(page.locator("#overview-title")).toBeVisible();
});

test("loads GSAP in order and renders the portfolio without page errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.reload({ waitUntil: "networkidle" });
  expect(await page.evaluate(() => Boolean(window.gsap && window.ScrollTrigger))).toBe(true);
  await expect(page.locator(".project")).toHaveCount(13);
  await expect(page.locator(".timeline-item")).toHaveCount(1);
  await expect(page.locator(".stack-group")).toHaveCount(7);
  expect(errors).toEqual([]);
  await revealPageForScreenshot(page);
  await page.screenshot({ path: "test-results/desktop-home.png", fullPage: true });
});

test("project and skill disclosures expand and collapse with correct ARIA state", async ({ page }) => {
  const projectTrigger = page.locator(".project-trigger").first();
  const projectPanel = page.locator("#project-detail-0");
  await projectTrigger.click();
  await expect(projectTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(projectPanel).toHaveAttribute("aria-hidden", "false");
  await expect.poll(() => projectPanel.evaluate(el => getComputedStyle(el).height)).not.toBe("0px");
  await expect.poll(() => projectPanel.evaluate(el => el.style.height)).toBe("auto");
  await projectTrigger.click();
  await expect(projectTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(projectPanel).toHaveAttribute("aria-hidden", "true");
  await expect.poll(() => projectPanel.evaluate(el => getComputedStyle(el).height)).toBe("0px");

  const skillTrigger = page.locator(".skill-trigger").first();
  const skillPanelId = await skillTrigger.getAttribute("aria-controls");
  const skillPanel = page.locator("#" + skillPanelId);
  await skillTrigger.click();
  await expect(skillTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(skillPanel).toHaveAttribute("aria-hidden", "false");
  await expect.poll(() => skillPanel.evaluate(el => el.style.height)).toBe("auto");
  await skillTrigger.click();
  await expect(skillTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(skillPanel).toHaveAttribute("aria-hidden", "true");
});

test("command palette preserves search, focus trapping, Escape and focus restoration", async ({ page }) => {
  const openButton = page.locator("#palette-trigger");
  await openButton.click();
  const backdrop = page.locator("#palette-backdrop");
  const search = page.locator("#palette-search");
  await expect(backdrop).toBeVisible();
  await expect(search).toBeFocused();
  await search.fill("projects");
  await expect(page.locator(".palette-option").first()).toContainText(/projects/i);
  await search.press("Shift+Tab");
  await expect(page.locator(".palette-option").last()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(backdrop).toBeHidden();
  await expect(openButton).toBeFocused();
});

test("theme toggle persists and restores the selected theme", async ({ page }) => {
  const toggle = page.locator("#theme-toggle");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("portfolio_theme"))).toBe("light");
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

for (const width of [390, 768, 1440]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.reload({ waitUntil: "networkidle" });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    await revealPageForScreenshot(page);
    await page.screenshot({ path: `test-results/portfolio-${width}.png`, fullPage: true });
  });
}

test("reduced-motion preference skips GSAP and leaves all content visible", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(BASE, { waitUntil: "networkidle" });
  expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true);
  expect(await page.evaluate(() => document.querySelectorAll(".project").length)).toBe(13);
  for (const selector of [".project", ".timeline-item", ".stack-group", "#connect-title"]) {
    await expect(page.locator(selector).first()).toBeVisible();
    const opacity = await page.locator(selector).first().evaluate(el => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBe(1);
  }
  expect(errors).toEqual([]);
  await context.close();
});

test("section navigation tracks the active section on scroll", async ({ page }) => {
  const projects = page.locator("#projects");
  await projects.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await expect(page.locator('.main-nav a[href="#projects"]')).toHaveAttribute("aria-current", "location");
  await page.locator("#experience").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await expect(page.locator('.main-nav a[href="#experience"]')).toHaveAttribute("aria-current", "location");
});

test("passes automated WCAG 2.1 A/AA accessibility checks", async ({ page }) => {
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const audit = await page.evaluate(async () => {
    const result = await axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }
    });
    return result.violations.map(item => ({
      id: item.id,
      impact: item.impact,
      description: item.help,
      nodes: item.nodes.map(node => ({ target: node.target, summary: node.failureSummary }))
    }));
  });
  expect(audit, JSON.stringify(audit, null, 2)).toEqual([]);
});

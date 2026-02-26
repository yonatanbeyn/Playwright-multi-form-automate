package org.yonatan.steps;

import com.microsoft.playwright.*;
import com.microsoft.playwright.options.SelectOption;
import io.cucumber.datatable.DataTable;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.en.*;

import java.util.Map;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertTrue;

public class FormStepDefs {

    private static final String BASE_URL = "http://localhost:3000";

    // Typing: ~120–180 ms per character (average human ~60 wpm ≈ 150 ms/char)
    private static final int TYPE_DELAY_MIN_MS = 100;
    private static final int TYPE_DELAY_MAX_MS = 220;

    // Short pause after focusing a field before starting to type
    private static final int FOCUS_PAUSE_MIN_MS = 300;
    private static final int FOCUS_PAUSE_MAX_MS = 700;

    // Pause between filling consecutive fields (reading the label, moving hand)
    private static final int BETWEEN_FIELDS_MIN_MS = 500;
    private static final int BETWEEN_FIELDS_MAX_MS = 1200;

    // Pause before clicking a button (reading, deciding)
    private static final int PRE_CLICK_PAUSE_MIN_MS = 800;
    private static final int PRE_CLICK_PAUSE_MAX_MS = 1800;

    // Pause after page transition to "read" the new page
    private static final int PAGE_READ_MIN_MS = 600;
    private static final int PAGE_READ_MAX_MS = 1400;

    private final Random rng = new Random();

    private Playwright playwright;
    private Browser browser;
    private Page page;

    // ── Lifecycle ─────────────────────────────────────────────────────────────

    @Before
    public void setup() {
        playwright = Playwright.create();
        browser = playwright.chromium().launch(
                new BrowserType.LaunchOptions().setHeadless(false).setSlowMo(0)
        );
        BrowserContext context = browser.newContext(
                new Browser.NewContextOptions().setViewportSize(1280, 800)
        );
        page = context.newPage();
    }

    @After
    public void teardown() {
        if (browser != null) browser.close();
        if (playwright != null) playwright.close();
    }

    // ── Human simulation helpers ──────────────────────────────────────────────

    /** Sleep for a random duration between min and max milliseconds. */
    private void pause(int minMs, int maxMs) {
        try {
            Thread.sleep(minMs + rng.nextInt(maxMs - minMs + 1));
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    /**
     * Click a field, wait a moment as if "reading" it, then type character-by-character
     * with randomised per-keystroke delays to mimic natural typing rhythm.
     */
    private void humanType(String selector, String text) {
        page.click(selector);
        pause(FOCUS_PAUSE_MIN_MS, FOCUS_PAUSE_MAX_MS);

        page.type(selector, text,
                new Page.TypeOptions().setDelay(
                        TYPE_DELAY_MIN_MS + rng.nextInt(TYPE_DELAY_MAX_MS - TYPE_DELAY_MIN_MS + 1)
                )
        );
    }

    /**
     * Hover over a button briefly (as if the cursor travels to it), then click.
     */
    private void humanClick(String selector) {
        pause(PRE_CLICK_PAUSE_MIN_MS, PRE_CLICK_PAUSE_MAX_MS);
        page.hover(selector);
        pause(150, 400);
        page.click(selector);
    }

    // ── Given ─────────────────────────────────────────────────────────────────

    @Given("I open the registration form")
    public void iOpenTheRegistrationForm() {
        page.navigate(BASE_URL);
        page.waitForSelector("text=Personal Information");
        pause(PAGE_READ_MIN_MS, PAGE_READ_MAX_MS);
    }

    // ── Step 1 ────────────────────────────────────────────────────────────────

    @When("I fill in personal information")
    public void iFillInPersonalInformation(DataTable table) {
        Map<String, String> data = table.asMap(String.class, String.class);

        humanType("#firstName", data.get("firstName"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#lastName", data.get("lastName"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#dateOfBirth", data.get("dateOfBirth"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        // Dropdown: hover → click → small read pause → select
        page.hover("#gender");
        pause(200, 500);
        page.selectOption("#gender", new SelectOption().setValue(data.get("gender")));
        pause(300, 700);
    }

    @And("I click Next on step 1")
    public void iClickNextOnStep1() {
        humanClick("button[type='submit']");
        page.waitForSelector("text=Contact Details");
        pause(PAGE_READ_MIN_MS, PAGE_READ_MAX_MS);
    }

    // ── Step 2 ────────────────────────────────────────────────────────────────

    @When("I fill in contact details")
    public void iFillInContactDetails(DataTable table) {
        Map<String, String> data = table.asMap(String.class, String.class);

        humanType("#email", data.get("email"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#phone", data.get("phone"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);
    }

    @And("I click Next on step 2")
    public void iClickNextOnStep2() {
        humanClick("button[type='submit']");
        page.waitForSelector("text=Address");
        pause(PAGE_READ_MIN_MS, PAGE_READ_MAX_MS);
    }

    // ── Step 3 ────────────────────────────────────────────────────────────────

    @When("I fill in address details")
    public void iFillInAddressDetails(DataTable table) {
        Map<String, String> data = table.asMap(String.class, String.class);

        humanType("#street", data.get("street"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#city", data.get("city"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#state", data.get("state"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#zip", data.get("zip"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);

        humanType("#country", data.get("country"));
        pause(BETWEEN_FIELDS_MIN_MS, BETWEEN_FIELDS_MAX_MS);
    }

    @And("I click Next on step 3")
    public void iClickNextOnStep3() {
        humanClick("button[type='submit']");
        page.waitForSelector("text=Review & Submit");
        pause(PAGE_READ_MIN_MS, PAGE_READ_MAX_MS);
    }

    // ── Step 4 ────────────────────────────────────────────────────────────────

    @Then("I should see the review page")
    public void iShouldSeeTheReviewPage() {
        assertTrue(page.locator("text=Review & Submit").isVisible(), "Review page should be visible");
        // Simulate reading through the review summary
        pause(1500, 3000);
    }

    @When("I submit the form")
    public void iSubmitTheForm() {
        humanClick("button[type='submit']");
    }

    @Then("I should see the success confirmation")
    public void iShouldSeeTheSuccessConfirmation() {
        page.waitForSelector("text=All done!");
        assertTrue(page.locator("text=All done!").isVisible(), "Success message should be visible");
        pause(800, 1500);
    }
}
const { test, expect } = require('@playwright/test');

// Data array containing your specific test cases
const scenarios = [
    { id: 'Pos_Fun_0001', input: 'mama gedhara yanavaa.', expected: 'මම ගෙදර යනවා.' },
    { id: 'Pos_Fun_0004', input: 'oyaata kohomadha?', expected: 'ඔයාට කොහොමද?' },
    { id: 'Pos_Fun_0011', input: 'mama iiyee gedhara giyaa.', expected: 'මම ඊයේ ගෙදර ගියා.' },
    { id: 'Neg_Fun_0001', input: 'mamagedharayanavaa', expected: 'මමගෙදරයනවා' },
    // NOTE: Copy and paste all 35 cases from your Excel sheet here following this format
];

test.describe('SwiftTranslator Automation - IT3040', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/');
    });

    // Loop through all Functional Test Cases
    for (const data of scenarios) {
        test(`${data.id}: Transliteration Check`, async ({ page }) => {
            const inputField = page.locator('#singlish'); // The input box
            const outputField = page.locator('#sinhala'); // The output box

            // Step 1: Fill the input
            await inputField.fill(data.input);

            // Step 2: Wait for real-time conversion (Brief delay for stability)
            await page.waitForTimeout(500); 

            // Step 3: Verify the output
            const actualText = await outputField.inputValue();
            expect(actualText.trim()).toBe(data.expected);
        });
    }

    // UI Test Case
    test('Pos_UI_0001: Real-time Output Updating', async ({ page }) => {
        const inputField = page.locator('#singlish');
        const outputField = page.locator('#sinhala');

        // Type letter by letter to simulate UI interaction
        await inputField.type('yanavaa'); 
        
        // Assert that the output box is not empty immediately
        const output = await outputField.inputValue();
        expect(output.length).toBeGreaterThan(0);
        expect(output).toBe('යනවා');
    });
});
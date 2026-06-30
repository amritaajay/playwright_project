// @ts-check
import { defineConfig, devices } from '@playwright/test';



export default defineConfig({
  testDir: './tests',
  expect: { timeout: 50 * 1000 },
  timeout: 40 * 1000,
  retries: 3,
  reporter: 'html',

  projects: [{
    name: 'chrome',
use: {
browserName:'chromium',
      headless: false,
      screenshot: "on-first-failure",
      video: "retain-on-failure",
      trace: "retain-on-failure",
      //viewport:{width :500,height :250},
      ...devices['Desktop Chrome']
    },
},
{
    name: 'safari',
use: {
browserName:'webkit',
      headless: false,
      screenshot: "on-first-failure",
      video: "retain-on-failure",
      trace: "retain-on-failure",
      //viewport:{width :500,height :250},
      // ...devices['Galaxy A55'],
      ignoreHTTPSErrors:true,
      permissions:['geolocation']
    },
},
{
   
    name:'firefoxproject',
use: {
browserName: 'firefox',
      headless: false,
      screenshot: "on-first-failure",
      video: "retain-on-failure",
      trace: "retain-on-failure",
      //viewport:{width :500,height :250},
      ...devices['iPhone 13 Pro']
},//closing brace for use

  }
], //closing bracket for project array
});
// npx playwright test login.spec.js --config=playwright.config1.js --project=safari

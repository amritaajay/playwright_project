// @ts-check
import { defineConfig, devices } from '@playwright/test';



export default defineConfig({
  testDir: './tests',
  expect:{timeout:50*1000},
   timeout:40*1000,
  reporter:[
    ['list'],
    ['allure-playwright']
  ],
     use: {
   headless :false
  },

 
});


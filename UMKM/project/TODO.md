# TODO: Fix ESLint Errors in UMKM App

## Completed
- [x] Analyze ESLint output and identify issues
- [x] Create comprehensive plan
- [x] Get user approval for plan
- [x] Fix parsing error in src/components/automation/BotTransactionManager.tsx (line 349: invalid JSX syntax with "< 2s")
- [x] Remove unused variables/imports in src/App.tsx (businessInfo, error vars, any type in handleBusinessSetup)
- [x] Remove unused imports in src/components/OrderForm.tsx (CatalogItem, _)

## Pending
- [ ] Remove unused variables/imports in src/App.tsx (Search, Calculator, currentLanguage, isTablet, audioBlob, data)
- [ ] Replace 'any' types in src/App.tsx with proper types
- [ ] Replace 'any' types in src/components/CampaignEditor.tsx
- [ ] Remove unused imports in src/components/VoiceRecorder.tsx (MicOff, ApiService, error vars)
- [ ] Replace 'any' in src/components/analysis/UMKMAnalysis.tsx
- [ ] Remove unused imports in dashboard components (RecentActivity, StatsCards, etc.)
- [ ] Replace all 'any' types in src/services/ApiService.ts with generics/interfaces
- [ ] Fix no-case-declarations in src/services/DigitalProductService.ts and remove unused var
- [ ] Replace 'any' types in other services (IntegrationService.ts, MultilingualBotService.ts, TelegramBotService.ts, ThermalPrinter.ts, ThermalPrinterWeb.ts, WhatsAppBotService.ts)
- [ ] Fix React hook warnings in DigitalSubscriptionManager.tsx and ThermalPrinterManager.tsx
- [ ] Address fast refresh warnings in context files (LanguageContext.tsx, ThemeContext.tsx)
- [ ] Add missing types in src/types/index.ts and src/types/digitalProducts.ts for 'any' replacements
- [ ] Re-run ESLint to verify all fixes
- [ ] Test app build with npm run dev
- [ ] Test key features (bots, orders, printer) for runtime issues

## Notes
- Prioritize syntax/parsing errors first for buildability
- Use existing types where possible; extend src/types/ as needed
- After each file fix, update this TODO

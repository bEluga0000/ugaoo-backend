# Questions & Surveys Module

## Generic Question Utilities (`src/utils/questionUtilities.ts`)

All question types (baseline, soil sample, land verification) share the same utility functions. Pass the Drizzle table reference and get all CRUD + translation + config operations:

```ts
getQuestions(db, table, query)
createQuestion(db, table, input, userInfo)
getQuestionsWithTranslations(db, table, query)
getQuestionsConfig(db, table, query)
addTranslation(db, table, translationTable, input, userInfo)
deleteTranslation(db, table, translationTable, id)
addConfig(db, table, configTable, input, userInfo)
deleteConfig(db, table, configTable, id)
```

## Baseline Questions

- Route: `/baseline-questions`
- Route file: `src/routes/admin/settings/baselineQuestion.ts`
- Model: `src/models/admin/settings/baselineQuestionModel.ts` — thin wrappers over `questionUtilities`
- Schema: `src/types/schemas/admin/setting/question.ts`

Question response shape:
```ts
{
  id, section, order, questionGroup,
  translations: [{ id, language, languageLabel, questionText }]
  configs: [{ id, location, visibility, required }]
}
```

## Land Verification Questions

- Model: `src/models/admin/settings/landverificationQuestionModel.ts` — same pattern, different table

## Soil Sample Questions

- Model: `src/models/soilSampleQuestionModel.ts` — same pattern, different table

## Adding a New Question Type

1. Create wrappers in a new model file using `questionUtilities` functions
2. Create a route file using `createXyzRoutes()` factory
3. Register the route in `src/routes/index.ts`
4. No new utility code needed — the generic utilities handle everything

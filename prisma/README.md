# Prisma data model

`schema.prisma` defines PostgreSQL, Auth.js adapter tables, the core learning hierarchy, and initial exam records. `seed.mjs` creates three ordered courses, seven original MDX lessons, and a versioned networking question bank. Run `npm.cmd run db:seed:check` to validate seed references without database access.

The networking exam migration is in `migrations/20261120130000_networking_exam_schema` and has been applied to the local development database. The local database role lacks permission to create Prisma's shadow database, so `migrate dev --create-only` cannot generate migrations there. Review migration SQL in the repository and use `migrate deploy` for this existing migration. Do not grant broad database permissions just to work around the shadow database. The question seed requires regenerating Prisma Client; stop the local dev server first on Windows if it holds the engine DLL open.

The follow-up `20261123100000_exam_response_position` migration stores the order of questions shown in each attempt. Both assessment migrations were applied locally. `npm run db:verify:exam-seed` checks that the 15 active questions each have four choices and exactly one correct answer.

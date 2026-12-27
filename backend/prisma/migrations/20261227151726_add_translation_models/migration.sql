/*
  Warnings:

  - You are about to drop the column `content` on the `posts` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `posts` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `posts` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `posts` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `tags` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `tags` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "locale" AS ENUM ('pt-BR', 'en');

-- DropIndex
DROP INDEX "posts_slug_key";

-- DropIndex
DROP INDEX "tags_slug_key";

-- AlterTable
ALTER TABLE "posts" DROP COLUMN "content",
DROP COLUMN "description",
DROP COLUMN "slug",
DROP COLUMN "title";

-- AlterTable
ALTER TABLE "tags" DROP COLUMN "name",
DROP COLUMN "slug";

-- CreateTable
CREATE TABLE "post_translations" (
    "post_id" UUID NOT NULL,
    "locale" "locale" NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "description" TEXT NOT NULL,
    "content" TEXT NOT NULL,

    CONSTRAINT "post_translations_pkey" PRIMARY KEY ("post_id","locale")
);

-- CreateTable
CREATE TABLE "tag_translations" (
    "tag_id" UUID NOT NULL,
    "locale" "locale" NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "tag_translations_pkey" PRIMARY KEY ("tag_id","locale")
);

-- CreateIndex
CREATE UNIQUE INDEX "post_translations_locale_slug_key" ON "post_translations"("locale", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "tag_translations_locale_slug_key" ON "tag_translations"("locale", "slug");

-- AddForeignKey
ALTER TABLE "post_translations" ADD CONSTRAINT "post_translations_post_id_fkey" FOREIGN KEY ("post_id") REFERENCES "posts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tag_translations" ADD CONSTRAINT "tag_translations_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "tags"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "post_translations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "tag_translations" ENABLE ROW LEVEL SECURITY;
# Ubiquitous Language

Status: initial glossary; terminology approved — M03.0, 2026-12-26.
The business rules and naming convention below reflect approved scope. This document does not claim implementation or validation.

## Editorial domain

| Term                   | Definition                                                                                                                                                                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Post                   | A single editorial item with a stable identity, shared publication status, publication date, timestamps and tags. A post has Portuguese and English representations.                                                                               |
| Post Translation       | The title, slug, description and Markdown content of a post in one language. It belongs to the post and has no independent editorial lifecycle.                                                                                                    |
| Tag                    | A single topic used to classify posts, with a stable identity independent of language.                                                                                                                                                             |
| Tag Translation        | The display name and slug of a tag in one language. It belongs to the tag.                                                                                                                                                                         |
| Locale                 | A supported identifier that determines the localized representation of editorial content. The only supported locales are pt-BR (Brazilian Portuguese) and en (English). Use Locale as the type and locale as the field or parameter across layers. |
| Localized              | A value represented across all supported locales. Use Localized<T> for this type in the Core.                                                                                                                                                      |
| Translation            | A language-specific representation of the same domain concept; not an independent post or tag. No automatic translation is implied.                                                                                                                |
| Slug                   | A URL-safe identifier for a post or tag within a language. The same slug may be used in different languages.                                                                                                                                       |
| Draft                  | A post that is not publicly available and may have incomplete translations.                                                                                                                                                                        |
| Published Post         | A post whose two translations are complete and valid and whose publication date is set.                                                                                                                                                            |
| Publication            | The editorial action that makes both languages of a post publicly available together.                                                                                                                                                              |
| Unpublication          | The editorial action that removes both languages of a post from public availability together.                                                                                                                                                      |
| Single-language Update | A change to one language of a post without changing the other. It is allowed; the CMS warns and requests confirmation, without a persisted synchronization marker.                                                                                 |
| Asset                  | A media resource with a shared identity, referenced by posts; detailed model is deferred.                                                                                                                                                          |
| Administrator          | The single identity authorized to manage editorial content in the CMS. No additional authors or tenants are supported.                                                                                                                             |

## Business invariants

- A post and a tag each have one identity regardless of language.
- Each post has one editorial status: DRAFT or PUBLISHED.
- A published post must have complete, valid translations in both languages and a publication date.
- A draft may be incomplete and is never returned as public content.
- A tag must have a valid name and slug in both languages.
- Slugs must be valid and unique within their resource type and language.
- Post–Tag associations are between the parent identities, never between translations.
- Publishing and unpublishing affect both languages together.
- A single-language update is allowed; no automatic translation, forced mirrored edits or persisted translation history.
- The public site uses explicit language-prefixed URLs and never substitutes content in the wrong language.

## Terminology and implementation boundaries

- Use Post for the domain entity and post/posts in reader-facing and administrative copy in both Portuguese and English. Use the shared posts public route segment (/pt/posts/[slug], /en/posts/[slug]); slugs remain localized. Do not use Article or Artigo as alternative product terms.
- Use Tag, not Category, unless a separate classification concept is intentionally introduced.
- Use Locale, LOCALES and locale consistently for editorial content selection, persistence, API and frontend internationalization. A BCP 47 language tag can carry a regional subtag (pt-BR); no independent language/region hierarchy is needed.
- Use translations for the collection of locale-specific content. LOCALES denotes the supported identifier set, not the translations themselves.
- Use PostTranslation and TagTranslation for the respective localized representations. The Core remains independent of frontend frameworks; shared terminology does not create a dependency.
- Publication is an editorial event, while Release is a software versioning event.

Keep this glossary aligned with the Core, database, API and technical documentation. Add or revise terms when the model changes; do not invent concepts to anticipate unsupported features.

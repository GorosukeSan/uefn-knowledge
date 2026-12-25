# Checking in-island purchases against the guidelines, and when localization blocks publishing

> Summary: A procedure for mechanically checking an island that sells items for V-Bucks against the monetization guidelines before publishing, and the conditions under which in-island purchases need translations in every language. Read it when naming products and descriptions, when checking before release, or when publishing stops with "translations are missing". Product definitions and how to write purchases are in [In-island transactions](EntitlementsAndOffers.md).
> Applies to: UEFN v43.12

## Problem / Background
- The monetization guidelines apply only to V-Bucks transactions. If you also match products priced in an island's own coins, or NPC dialogue, against the banned-word list, you get a pile of false positives.
- Banned words (Glider, Contrail, Drift Trail and other names of existing Fortnite item types) apply not only to a product's name and description but also to the translated words.
- For an island with in-island purchases, gaps in the translation data block the upload.

## Solution

### 1. Decide first whether it is sold for V-Bucks
- In the product definition (the Verse product list), separate V-Bucks sales from own-currency sales. Only the name, description and short description of V-Bucks products are subject to the guideline check. If you add this classification before matching every string in the translation data (PO) against banned words, you can exclude false positives from own-coin products and NPC dialogue.
- Even a cosmetic-only product must not have a name or description that matches a type sold in the item store (gliders, contrails, etc.). If it has an effect, set `ConsequentialToGameplay=true` in the product definition and describe the effect in the description (→ [In-island transactions](EntitlementsAndOffers.md), item 1).
- Keep a banned-word list and run every product name through it in every language. If a name hits a real word, rename it.

### 2. When translating to avoid banned words, avoid the translated words too
- If names are translated per language, also avoid translations of banned words (for example the Japanese word for "glider", or "Gleiter" in German).
- Decide the product-name policy per language. State that machine translations have not been checked by native speakers.

### 3. An island with V-Bucks offers needs non-empty translations in every language
- Publishing stops with the message that in-island purchases must be translated into all available languages. The condition is that the translation of every Verse `message` is non-empty in every language under "languages to generate".
- **The PO that goes into the upload is not the one under the project's Content folder but a per-PC working PO** (under the local app data, `UnrealEditorFortnite/Intermediate/…/<project name>`). The PO under Content is merged only when it is newer than the working one (the log shows `Merge applied` / `skipped`). An empty `msgstr` in Content does not erase a translation in the working PO.
- Changing the English source empties that entry's translation in every language on export.
- Check the translation data (PO) in together with the assets (if only one of them is checked in, it is not used).
- The name and description (`message` type) of a `description_component`, such as on equipment, cannot be read or written from MCP or Python even in v43.12. Type them into the Details panel in the editor.
- For images that have localized versions, keep the same path and name and replace only the contents (→ [Validation errors at session start and save, and asset corruption](SessionValidationErrors.md), item 3).

### 4. Renames can be rolled back by an external update
- After a rename, running "update localization" can bring back the pre-rename words. For changes like renames, check file timestamps and contents again before and after updating localization.

### 5. Items to check before publishing
- The age requirement for in-island purchases, developer program registration, and the age-rating (IARC) answers. You can try V-Bucks purchases in editing sessions and private playtests: no V-Bucks are deducted, and purchased entitlements are removed when the session ends. Real charges happen only on a published island ([In-island transactions](EntitlementsAndOffers.md)).
- Do not put SNS links or account names inside the island. Guide players through the creator profile feature to the official page instead, and read the latest rules before publishing.

## Anti-patterns
- Putting own-currency products or NPC dialogue under the guideline check.
- Fixing only the name and leaving the description and translated words.
- Fixing the PO under Content and assuming it equals the working PO that goes into the upload.
- Checking the translation data in separately from the assets.

## Related
- [In-island transactions](EntitlementsAndOffers.md)
- [Validation errors at session start and save, and asset corruption](SessionValidationErrors.md)

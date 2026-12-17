# Key workflow

Binding defines the library and the file layout. On profile `next-app` with `next-intl`, use `useTranslations` / `getTranslations` and `messages/<locale>.json` (`@fe-next` [i18n](../../fe-next/references/i18n.md)). Other stacks use `t()` / `Trans`.

## Adding a string

| Step | Action |
| ---- | ------ |
| 1 | Search existing keys in the module namespace — reuse before create |
| 2 | Add the key to the **source locale from binding** (do not assume `en`) per [key-structure](key-structure.md) |
| 3 | Mirror it in every **shipped** locale, or follow the WIP policy — [key-verify](key-verify.md) |
| 4 | Replace the literal with the binding helper |
| 5 | Run the binding verify command |

## Reuse vs duplicate

| Prefer | Avoid |
| ------ | ----- |
| One `common.actions.save` per app/module | `save`, `submit`, `confirmSave` synonyms |
| Module-level `empty.noResults` | Copy-paste empty state per list |
| Feature-specific only when meaning differs | “Delete” vs “Remove” without product reason |

Pick **one** verb for primary save per module ([fe-ui microcopy](../../fe-ui/references/microcopy-voice.md)).

## Namespaces

One namespace per product module when possible — [namespaces-and-loading](namespaces-and-loading.md). Cross-namespace `t` only via binding pattern.

## Rich text

- Links inside copy: `Trans` / `IcuTrans` with numbered tags — not raw HTML in JSON unless sanitizer pipeline ([fe-security XSS](../../fe-security/references/xss-and-html.md)).
- User-generated names in interpolation — never as HTML; React escapes text nodes.

## PR checklist

```
- [ ] No new hardcoded user-visible string in ui/
- [ ] Key added to source + shipped locales (or ticket for lagging locale)
- [ ] verify script passes
- [ ] Plural uses ICU / suffix rules — not concat
- [ ] New dense layout checked in one non-default locale
```

## fe-ui

Tone and register: [locale-and-content](../../fe-ui/references/locale-and-content.md), [microcopy-voice](../../fe-ui/references/microcopy-voice.md).

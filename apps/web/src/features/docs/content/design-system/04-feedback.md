---
description: Alerts, toasts, confirm dialogs, sheets, and menus.
---

# Feedback

## Alerts

`Alert` is built from the real `Card`, `CardBody`, and `CardFooter`:

- The body holds the optional title and the message.
- The footer holds the tone icon and label.
- Tones change only the footer background and text color.

Use alerts for inline context that stays in the flow. They always show a tone footer.

## Toasts

`useToast` shows short-lived confirmations.

- Text size is `text-sm`, width starts at `min-w-72`.
- Icons are not circles.
- Tones: `success`, `info`, `warning`, `error`.
- Toasts stack at the bottom center and dismiss on their own.

Use a toast after an action the user just completed. Do not use it for page-load failures.

## Confirm dialogs

`ConfirmDialog` is for destructive or irreversible actions. It takes a `tone`, a description, and a pending state, and always renders a footer with cancel and confirm actions.

## Dialogs and drawers

- `DialogContent` is centered, scrolls when tall, and ends with `DialogFooter`.
- `DrawerContent` is a right-side sheet on desktop and full-width on mobile, and ends with `DrawerFooter`.
- Footers reach the container edge and own the bottom radius.

## Menus and popovers

- `DropdownMenuContent` and `PopoverContent` never clip their children.
- Any menu with a footer ends with `DropdownMenuFooter`.
- Popovers used for detail cards compose `Card`, `CardBody`, and `CardFooter`.

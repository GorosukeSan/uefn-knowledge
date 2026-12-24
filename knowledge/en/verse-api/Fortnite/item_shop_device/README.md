# item_shop_device

> Summary: Opens the Fortnite item shop when activated.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to lead players from your island to the Fortnite item shop. Verse can only enable and disable it. There is no function to open the shop for a certain person and no event for a purchase.

This is not a shop of your own that sells weapons for in-island coins. For that, see the [item shop sample](../../../uefn/06_Samples/ItemShop.md).

## Declaration
```verse
# Allows the item shop to be opened when activated
item_shop_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |

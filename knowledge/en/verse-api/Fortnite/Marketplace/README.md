# Marketplace (module-level functions and values)
> Summary: Old names for the sales API that moved to [/UnrealEngine.com/Marketplace](../../UnrealEngine/Marketplace/README.md). Everything here is a deprecated alias; do not use it in new code.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Marketplace`

## How to rewrite it
Replace `using { /Fortnite.com/Marketplace }` with `using { /UnrealEngine.com/Marketplace }`. Types and functions keep their names, so the calls stay as they are.

Places that spell out the full name, such as `(/Fortnite.com/Marketplace:)BuyOffer`, still point to the old module after you change the `using`. Search for them and fix them too.

`GetPriceVBucks`, `GetPurchasedEntitlements` and the restriction checks returned the same results in both modules (v44.00). Nothing breaks if you wait, but using the old names produces warning 2009.

## Related
- [Selling inside your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)

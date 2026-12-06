# client_id

> Summary: Usage: Licensed users create a derived version of `client_id` in their module. The Verse class path for your derived `client_id` is then used as the configuration key in your backend service to map to your endpoint.  WARNING: do not make your derived `client_id` class public. This object type is your private key to your backend.  Example: my_client_id<internal> := class<final><computes>(client_id) MyClient<internal> := MakeClient(my_client_id)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/WebAPI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Usage:
# Licensed users create a derived version of `client_id` in their module.
# The Verse class path for your derived `client_id` is then used as the
# configuration key in your backend service to map to your endpoint.
# 
# WARNING: do not make your derived `client_id` class public. This object
# type is your private key to your backend.
# 
# Example:
# my_client_id<internal> := class<final><computes>(client_id)
# MyClient<internal> := MakeClient(my_client_id)
client_id<native><public> := class<abstract><computes>:
```

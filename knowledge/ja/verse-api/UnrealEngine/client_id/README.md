# client_id

> 要約: ライセンスされたユーザーが自分のモジュールで派生版を作って使う抽象クラス `client_id`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/WebAPI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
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

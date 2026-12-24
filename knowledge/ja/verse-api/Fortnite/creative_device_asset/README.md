# creative_device_asset

> 要約: デバイスのアセットを表す内部用の型です。自分のコードで使うことはありません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
コードで作ることも（`<epic_internal>`）、デバイスを出すために渡すこともできません。[SpawnProp](../Devices/SpawnProp.md)で出せるのは[creative_prop_asset](../creative_prop_asset/README.md)のpropだけです。デバイスは、レベルに置いて`@editable`でつなぎます。

## 宣言
```verse
@predicts_compatible
# Internal asset for representing creative devices.
creative_device_asset<native><public> := class<computes><final><epic_internal>:
```

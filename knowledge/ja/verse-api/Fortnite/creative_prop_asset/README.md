# creative_prop_asset

> 要約: コードから出すpropの「元になるアセット」を表す型です。[SpawnProp](../Devices/SpawnProp.md)に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
出す物を後から詳細パネルで差し替えられるように、`@editable`のフィールドにして使います。初期値には`DefaultCreativePropAsset`を入れます。

```verse
# クラスの中
@editable
CoinAsset:creative_prop_asset = DefaultCreativePropAsset
```

レベルに置いたpropの方は[creative_prop](../creative_prop/README.md)で受けます。どちらも詳細パネルで選びますが、`creative_prop`は「そこに置いてある1個」、こちらは「何個でも出せる型」と考えると区別しやすくなります。

## 動きと注意点
- 詳細パネルで選び忘れると、`SpawnProp`は成功したまま、仮のピンクの箱が出ます。出た物がこの箱なら、アセットが未設定です。
- 用意の仕方と、出せる数の上限は[propのアセットと出し方](../../../uefn/04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)にあります。

## 宣言
```verse
@ignore_constructor_access_specifier
# Asset used to spawn `creative_prop` instances.
creative_prop_asset<native><public> := class<computes><concrete><final><epic_internal>:
```

# fort_outfit_cosmetic_prefab

> 要約: Fortniteのアウトフィットのプレハブです。体のメッシュを入れる`MeshComponent`を持っています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
アウトフィットを作るときは、このプレハブを直接ではなく、体型が決まっている4つの土台のどれかを元にします。アウトフィットの体型は、どの土台から作ったかで決まるためです。作り方は[masculine_medium_outfit_template](../masculine_medium_outfit_template/README.md)にまとめています。

用意されたアウトフィットのプレハブをまとめて扱うコードを書くときには、この型で受け取れます。次の例は、名前を調べて画面に出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

PrintOutfitName(Outfit:fort_outfit_cosmetic_prefab):void =
    Print(Outfit.DescriptionComponent.Name)
```

## 動きと注意点
使えるメッシュは1つだけです。髪や服を別々のメッシュに分けている場合は、1つにまとめてから入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a Fortnite outfit: a fort_cosmetic_prefab whose cosmetic component is a fort_outfit_cosmetic_component.
fort_outfit_cosmetic_prefab<native><public> := class<concrete><epic_internal>(fort_cosmetic_prefab):
    MeshComponent<native><public>:mesh_component = external {}

    CosmeticComponent<override>:fort_outfit_cosmetic_component = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MeshComponent` | `mesh_component` | 体のメッシュ |
| `CosmeticComponent` | `fort_outfit_cosmetic_component` | アウトフィットであることを示すcomponent |

## 関連
- [fort_cosmetic_prefab](../fort_cosmetic_prefab/README.md)
- [自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)

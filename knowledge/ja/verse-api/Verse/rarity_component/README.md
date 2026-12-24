# rarity_component
> 要約: entityにレアリティを付けるcomponentです。アイテムの格付けを、値段・枠の色・抽選の重みに使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
レアリティそのものは`Rarity`に入れる[rarity](../rarity/README.md)の値で、`common_rarity`から`legendary_rarity`まで5段階あります。1つのentityが持てるレアリティは1つだけです。Fortniteのアイテムに付けるなら、[FortniteRarities](../../Fortnite/FortniteRarities/README.md)の値を入れます。

付け忘れに注意してください。何も入れないと、5段階のどれでもない元の`rarity`になり、`common_rarity`としても扱われません。

## 使い方
レアリティで買い取り値を変える例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SellPrice(Item:entity)<reads>:int =
    if (Rank := Item.GetComponent[rarity_component].Rarity):
        # 高い方から順に調べる
        if (legendary_rarity[Rank]):
            500
        else if (epic_rarity[Rank]):
            200
        else if (rare_rarity[Rank]):
            80
        else:
            20
    else:
        0
```

レアリティは、上の段階が下の段階を継承しています。`epic_rarity[...]`は「エピック**以上**」なら成功するので、段階を分けるときは高い方から順に調べます。低い方から調べると、最初の`common_rarity`に全部が当てはまります。

付いていないentityでは`GetComponent`が失敗するので、`else`の側で0にしています。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Component that denotes the rarity of an entity.
rarity_component<native><public> := class<final_super>(component):
    # The rarity of this entity. An entity can have only one rarity.
    var Rarity<public>:rarity = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Rarity` | `rarity` | レアリティ。`set`で変えられる。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBeginSimulation`、`OnEndSimulation` | componentの始まりと終わりの処理。シーンから外した後も、最後に入れた`Rarity`を読める（v44.00）。 |

## 関連
- [重み付きの抽選](../../../uefn/06_Samples/WeightedLoot.md)

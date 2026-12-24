# masculine_medium_outfit_template

> 要約: 自作のアウトフィットを作るときの、「男性・標準体型」の土台になるプレハブです。これを元にしたプレハブに、自分のメッシュを入れて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
どの土台を元にしたかで、アウトフィットの体型が決まります。メッシュの体型に近い物を、4つの中から選びます。

1. エディタで、`masculine_medium_outfit_template`を元にしたプレハブを作る
2. 仮に入っている立方体のメッシュcomponentを取り除く
3. 自分のメッシュのcomponentを足す
4. `fort_outfit_cosmetic`を継承したクラスを書いて、`Styles`でプレハブと結び付ける

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }

# 自分の島では、エディタで作ったプレハブのクラスを使う
my_outfit_prefab := class(masculine_medium_outfit_template){}

my_outfit := class<concrete>(fort_outfit_cosmetic):
    Styles<override>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) =
        map{DefaultCosmeticStyle => my_outfit_prefab}
```

2を先にやるのは、1つの`entity`に同じ種類のcomponentを1つしか付けられないためです。立方体が残っていると、自分のメッシュを足せません。

キャラクターに着せるところまでの流れは、[自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)にまとめています。

## 動きと注意点
アウトフィットの名前と説明は`DescriptionComponent`、アイコンは`IconComponent`に入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The prefab for the masculine medium body type. To make an outfit with this body type, make a prefab in the editor based on it, remove its existing mesh component (a placeholder cube), add a mesh component with your mesh, then subclass fort_outfit_cosmetic in Verse and map DefaultCosmeticStyle to your prefab in Styles. An entity has only one component of each type, so the placeholder has to be removed before the new mesh component is added.
masculine_medium_outfit_template<public> := class<concrete>(fort_outfit_cosmetic_prefab):
    DescriptionComponent<override>:description_component = external {}
```

## 関連
- [feminine_medium_outfit_template](../feminine_medium_outfit_template/README.md)
- [masculine_large_outfit_template](../masculine_large_outfit_template/README.md)
- [feminine_large_outfit_template](../feminine_large_outfit_template/README.md)
- [fort_outfit_cosmetic_prefab](../fort_outfit_cosmetic_prefab/README.md)
- [cosmetic](../../UnrealEngine/cosmetic/README.md)

# UEFN から見た UE6 の Scene Graph の違いと注意点

> 要約: UE6の宣言を読んでUEFNのコードに生かしたい、またはUEFNのコードをUE6へ持っていきたい人向けです。UE6の宣言にあっても、UEFNで使えるとは限りません。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

型の名前と継承は、UEFNと同じ系統です。ただし、使えるかどうかは`@available`（アップロード時の版）と、クラスの`epic_internal` / `experimental`で決まります。このページでは、UEFN側の挙動は確かめていません。

## 新しいAPIを使う前に確認すること

1. 宣言の`@available{MinUploadedAtFNVersion := NNNN}`を見ます。数字は版の100倍で、4400はv44.00です。プロジェクトのアップロード時の版がこれ未満なら使えません。
2. クラスの指定を見ます。名前が公開でも、クラスが`epic_internal`なら生成も継承もできません。
3. `@experimental`かどうかを見ます。
4. 最後に、UEFNのビルドとdigestで確かめます。

## 版ごとの主な追加

| 条件 | 主なもの |
|---|---|
| 3800 | 表示するプレイヤーの限定（`SetPresentableToPlayers`） |
| 4000 | `component.OnReceive`、rarity / stackable系 |
| 4300 | `entity_handle`、`component_handle`、`mesh_part_handle` |
| 4400 | `entity`が`origin`を実装、`occupancy_component` |

## 気を付けたい挙動

次の内容は、どれもUE6の宣言とソースから読んだものです。UEFNで同じとは限りません。

v44.00以降の条件では、entity自身がoriginです。従来の`entity_origin`は、それより前の条件のプロジェクト向けに残っている非推奨の型です。`origin`を自分で実装することはできません。

`GetGlobalTransform` / `SetGlobalTransform`は`<predicts>`を持っています。名前に`Predicts`が付く版は非推奨です。公開されているTickのフェーズは、`PrePhysics`と`PostPhysics`だけです。

コンポーネントでは、ライトは1つのエンティティに1つです（`light_component`が`<final_super>`）。`mesh_component`、`sound_component`、`particle_system_component`は型自体がepic_internalで、`text_display_component`は非推奨です。

`simulation_entity` / `level_entity`は型としては扱えないので、`GetSimulationEntity[]`で`entity`として取ります。

ほかに引っかかりやすいのは次の4つです。

- `FindDescendantEntities`は自分自身も返します。
- `SendUp`を消費しても、同じエンティティの他のコンポーネントは止まりません。
- `OnSimulate`はクライアントでは動きません。
- プレハブは、未設定のフィールドがあると`{}`で生成できません（[Prefab](Prefab.md)）。

## UEFNで使える前提にしないもの

衝突の物理イベント、`physics_component`、`capsule_mesh_component`、乗り物系のコンポーネント、追加のTickフェーズは、実験的またはepic_internalです。ちなみに、`@available`で弾かれたときに出るエラー文は未確認です。

## 関連

- [Overview](Overview.md)
- [BuiltinComponents](BuiltinComponents.md)
- [uefn: SceneGraphApiConstraints](../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)

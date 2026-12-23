# SmartObjects: AI が予約して使う場所を定義する

> 要約: UE6でAIをベンチに座らせるようなSmartObjectを組む人向けです。「検索しても0件」「予約できたのに使えない」といった引っかかりの原因をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

SmartObjectは、ベンチや見張り台に**スロット**（使う位置）を置いて、AIやプレイヤーが予約して使う仕組みです。流れは、検索 → 予約 → 使用 → 解放です。「どう使うか」はSmartObject本体ではなく、スロットに付ける**BehaviorDefinition**が持ちます。

| プラグイン | 役割 | 状態 |
|---|---|---|
| SmartObjects | 本体 | Experimental・Betaの表示なし |
| GameplayBehaviors | 使い捨ての振る舞い | Beta |
| GameplayBehaviorSmartObjects | スロットでGameplayBehaviorを実行 | Experimental |
| GameplayInteractions | スロットでStateTreeを実行 | Experimental |

Mass用のタスクもあります（[Mass](Mass.md)）。専用のMCPツールセットはありません。

## AIを座らせる

1. SmartObjectsとGameplayBehaviorSmartObjectsを有効にします。
2. SmartObject Definitionを作り、スロットを足して位置と向きを座面に合わせます。立つ位置は、入口の注釈（Entrance）で置きます。
3. BehaviorDefinitionにGameplayBehaviorの定義を足して、座るモンタージュと`ActivityTags`を設定します。
4. アクタに`SmartObjectComponent`を付けて、定義を指定します。
5. AI側は、検索 → `MarkSlotAsClaimed` → `Move To And Use Smart Object With Gameplay Behavior`の順に呼びます。

StateTreeで書きたい場合は、GameplayInteractionsを有効にします。スキーマ"Gameplay Interactions"の[StateTree](StateTree.md)を作って、定義に指定してあげます。

## Pythonから予約する

```python
import unreal

world = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
subsystem = unreal.get_world_subsystem(world, unreal.SmartObjectSubsystem)

request = unreal.SmartObjectRequest()
# 既定の QueryBox は大きさゼロなので、必ず広げる
request.set_editor_property("query_box", unreal.Box(
    unreal.Vector(-1000, -1000, -1000), unreal.Vector(1000, 1000, 1000)))

results = subsystem.find_smart_objects_bp(request)  # 0 件なら None
for result in results or []:
    print(result)
```

PIEのサーバー側ワールドで、スロットを検索する例です。注目してほしいのは`QueryBox`を広げている所で、既定は大きさゼロなので、**広げないと0件です。** 関数名は確認していますが、このコードの実行は未検証です。

BP関数ライブラリのPython名は`unreal.SmartObjectLibrary`です。予約は`mark_smart_object_slot_as_claimed`で、**戻り値の予約ハンドルは必ず持っておき、終わったら`mark_smart_object_slot_as_free`を呼んでください。** ちなみに、定義のスロットは`set_editor_property`ではなく`import_text`で書き込みます。

## 一時的に使えなくする

| 範囲 | 方法 |
|---|---|
| オブジェクト全体 | `SetEnabledForReason(Handle, 理由タグ, false)`。すべての理由が有効に戻るまで使えない |
| スロット | `SetSlotEnabled` |
| 条件で絞る | スロットのRuntimeTagsと事前条件（World Condition） |

## World Partitionで遠くのものも見つける

コンポーネントの`bCanBePartOfCollection`（既定false）をtrueにします。常時ロードの場所に`SmartObjectPersistentCollection`を置いて、コレクションのビルダーを実行してください。こうすると、アクタがアンロードされても予約状態が残ります。

## 予約したのに奪われる

スロットの状態は`Free` → `Claimed` → `Occupied`と進みます。予約には優先度があるので、**高い優先度のClaimは、低い優先度で予約済みのスロットを奪えます。** 奪われたことは、無効化コールバックを登録していないと分かりません。

検索結果には、既定では予約済みと無効のスロットは出てきません。利用者タグ、ActivityTagsへのクエリ、BehaviorDefinitionの型などで絞れます。1件だけ返す検索は、番号の若いスロットを返すとは限りません。

## ハマりやすい所

**クライアントにはSubsystemがありません。** サーバーで決めて、結果をレプリケートしてあげます。また、**BehaviorDefinitionの無いスロットは、予約できても使用中にできません。**

タグの合成方針は、既定がOverrideです。スロットに1つでもタグを入れると、定義側のタグは無視されます。両方使いたい場合はCombineにしてください。プロジェクト設定を変えても、既存アセットは変わりません。

登録されないときは、次の所を見てみましょう。定義の検証に失敗したオブジェクトは黙って登録されないので、ログの`LogSmartObject`を確認します。`ai.smartobject.DisableRuntime`が有効な場合も、何も登録されません。

ほかに、`CanBeClaimed`は事前条件を評価しません。検証フィルタはCDOの値が使われるので、派生クラスを作って設定します。UE4・UE5初期の名前のClaim / Use / Releaseは、`MarkSlotAsClaimed` / `MarkSlotAsOccupied` / `MarkSlotAsFree`になっています。

## 確認したこと
- エディタで確認: Pythonの関数名、予約の奪い合い、クライアントにSubsystemが無いこと。
- 未検証: Pythonの検索の例の実行。
- ソースで確認: 上に挙げていない内容。

## 関連
- [StateTree](StateTree.md)
- [Mass](Mass.md)
- [WorldPartition](WorldPartition.md)

# トランザクションによる原子的な更新（消費＋付与を一括で確定）

> 要約: 「支払い→付与」のように両方成功しないと困る処理は、すべて `<transacts>` の操作なら `<decides><transacts>` 関数に並べるだけで、途中失敗時に自動で全部巻き戻る。no_rollback な操作（通貨 API など）が混ざる場合は手動の補償処理か、単一の書き込みにまとめる。原子化の書き方はこのページが正本（[02_SceneGraphDesign/SceneGraphItemPatterns](../02_SceneGraphDesign/SceneGraphItemPatterns.md) の 5 はアイテム固有の注意と参照だけ）。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 1 のコード例は未検証）

## 問題 / 背景
- 「コストを消費したが付与に失敗した」「片方だけ保存された」状態は、手動の返金処理を書くと漏れやすい。
- Verse のトランザクションは `<transacts>` の操作だけを巻き戻せる。no_rollback な操作（例: 一部の通貨消費 API、`<localizes>` の引数付きメッセージ生成、デバイスの Activate 類）は巻き戻せず、失敗コンテキストの中では呼べない（3512）。

## 解決策

### 1. 全部 `<transacts>` なら `<decides><transacts>` 関数に並べる
インベントリの `RemoveItem` / `SetStackSize` / `AddItemDistribute` などは `<transacts>`。消費と付与を1つの `<decides><transacts>` 関数に並べ、呼び出し側は失敗コンテキストで呼ぶ。付与が失敗すれば消費も自動で元に戻る。先に消費するので、支払いで空いた枠に付与できる利点もある。
#### 全部成功したときだけ確定する場合
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }

# 交換所の component。購入ボタンを押したときの処理から Buy を呼ぶ
shop_component<public> := class<final_super>(component):

    # 代金のアイテムを全部外す。1 つでも外せなければ関数ごと失敗する
    ConsumeCostItems<private>(Inv:inventory_component, CostItems:[]entity)<decides><transacts>:void =
        for (Item : CostItems):
            Inv.RemoveItem(Item).GetSuccess[]     # result 型 → 失敗式に変換

    # 入れ替える物があれば外し、新しいアイテムを入れる
    SwapAndAdd<private>(Inv:inventory_component, Swap:?entity, NewItem:entity)<decides><transacts>:void =
        if (Target := Swap?):
            Inv.RemoveItem(Target).GetSuccess[]
        Inv.AddItemDistribute(NewItem).GetSuccess[]

    # 支払いと付与を 1 つにまとめる。どこかで失敗すれば支払いも取り消される
    TradeCost<private>(Inv:inventory_component, CostItems:[]entity, Swap:?entity, NewItem:entity)<decides><transacts>:void =
        ConsumeCostItems[Inv, CostItems]
        SwapAndAdd[Inv, Swap, NewItem]

    # 呼び出し側: 失敗コンテキスト（if の条件）で呼び、結果で表示を分ける
    Buy<public>(Inv:inventory_component, Costs:[]entity, Swap:?entity, NewItem:entity):void =
        if (TradeCost[Inv, Costs, Swap, NewItem]):
            Print("購入した")
        else:
            Print("購入できなかった")
```
（型チェック済み・v44.00）
- 鍵: `result` 型を返す API は `R.GetSuccess[]` で「エラーなら失敗」の失敗式に変換できる。`not R.GetError[]` のような二重否定は避ける。`GetSuccess[]` の形そのものは v43.00 のビルドで通る（→ [VersionMigration](VersionMigration.md) の 2-1）。インベントリ API を使ったこのコード例全体は未検証。

### 2. no_rollback が混ざるなら「事前確認 → 消費 → 失敗なら返却」を手で書く
例: 通貨消費が no_rollback の場合、付与可能かを先に確認 → 消費 → 付与失敗なら返却、の補償処理を書く。

### 3. 永続データは「1回の書き込み」にまとめる
コイン減算と解放フラグを別々に保存しない。新しいセーブレコードに両方を入れて `set SaveData[Player] = NewData` を1回だけ行う（→ [SaveDataPatterns](SaveDataPatterns.md)）。後段の処理（自動装備など）の失敗では購入自体を取り消さず、結果 enum（「購入済み・装備は失敗」のような値）で表す。

### 4. 公式ドキュメントによる裏付け
- （公式ドキュメント）`<decides><transacts>` の関数の中で `set` した後に失敗すると、それまでの `set` はすべて取り消される。「先に引いてから残高 >= 0 を確認する」書き方で、手動のロールバックは要らない。
```verse
using { /Verse.org/Simulation }

# 所持金を持つ class。購入の処理から TryPay を if の条件で呼ぶ
wallet<public> := class:
    var Gold<public>:int = 0

    # 先に引いてから残高を確かめる
    TryPay<public>(Cost:int)<decides><transacts>:void =
        set Gold -= Cost
        Gold >= 0                # 失敗すると上の減算も取り消される

    # 呼び出し側: 成功したときだけ減算が残る
    BuyPotion<public>():void =
        if (TryPay[50]):
            Print("買えた（残り {Gold}）")
        else:
            Print("お金が足りない（所持 {Gold}）")
```
（型チェック済み・v44.00）
- （公式ドキュメント）逆に「失敗しても残したい記録」（試行回数のカウンタなど）を失敗コンテキストの中に置くと消える（→ [FailableRollback](FailableRollback.md)）。
- （公式ドキュメント）`set` を含む式は `<transacts>` の文脈でだけ使える。状態を書き換える関数には `<transacts>` を明示する。関数に指定子が無いと no_rollback になる（v43.00 のビルドで確認 → [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md) の 6）。
- Subscribe / Cancel もトランザクションに参加する。v43 digest で `subscribable.Subscribe`（`event` / `proxy_listenable` / デバイスの listenable が実装）と `cancelable.Cancel` はどちらも `<transacts>`（巻き戻し可能）で、失敗コンテキストの中で呼べ、失敗すれば巻き戻る扱い（digest の宣言。Book of Verse の記述と一致）。実際に購読が消える・残ることの実行時の確認はまだ 未検証。購読と cancelable の保存は失敗コンテキストの外で行う方が読みやすい。

## アンチパターン
- 消費と付与を別々の `if` で行い、付与失敗時に手動で戻す（戻し忘れ・二重付与の温床）。
- no_rollback な操作を `<decides><transacts>` 関数に入れようとする（3512 でビルドが通らない）。

## 関連
- [FailableRollback](FailableRollback.md)
- [SaveDataPatterns](SaveDataPatterns.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [SubscriptionLifecycle](SubscriptionLifecycle.md)
- [`SceneGraphItemPatterns.md`](../02_SceneGraphDesign/SceneGraphItemPatterns.md)

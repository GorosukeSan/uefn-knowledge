# 自作アイテムの保持・預かり・ドロップ制御

> 要約: Verse で作ったカスタムアイテムが、Push Changes・チーム移動・区画の出入り・ドロップで「増える」「消える」「残量が戻る」「落ちる」問題の原因と対策。実行時エラー `Accessed None trying to read Class` もここ。アイテムを配る・預かる・落とせなくする設計をするときに使う。付与と回収の基本は [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（実機ログ・コード読み・ビルドが混在。確度が低いものは節ごとに印を付けた）

## 問題 / 背景
- プレイヤーの持ち物は、Push Changes やゲームのリセットをまたいで残る。Verse のクラスは Push で作り直されるので、古いクラスのアイテムが持ち物に残る。
- チーム移動・区画の出入りで、持ち物が消えたり作り直されたりする。
- プレイヤーの操作によるドロップは、Verse の `Drop` の上書きを通らない。

## 解決策

### 1. Push Changes で古いアイテムが残って増殖し、実行時エラーになる（片側だけ確認（v43.10））
- Push のログに `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.` が出て、カスタムアイテム・配布 component のクラスが作り直される。
- 症状 1: 新しい配布側は新クラスの component で数えるため古いアイテムを数えず「もう 1 つ配る」。Push のたびに増える。
- 症状 2: 古いアイテムの `OnSimulate` が捨てられたクラスを読もうとして `Accessed None trying to read Class` の実行時エラー（開始 20 秒前後）。
- 新しいコードからは、古いアイテムを Verse の型で見分けられない。対策:
  - 入れ替わる前の古いコードが、`OnEndSimulation`（ゲームリセットで呼ばれる）で自分の配ったアイテムを外す。
  - 取りこぼす分は、Push で作り直されないエンジン側の値（`description_component.Name` など）を目印にして、次回の確認時に外す。

### 2. 「取り外しを断る」ではなく「落ちたら戻す／捨てられたら自分を消す」（確認済み（v43.10。実機とビルド））
- `remove_item_query_event` にエラーを足して取り外しを拒否する作りは避ける。Push 後に古い処理のまま残ったアイテムが取り外しを断ち、新しい側が外せなくなった。外す理由が通知に入っていないため、コードの `RemoveItem`（入れ替えや回収）まで拒否してしまう。
- 配る側が外す手順: 先に取り外しの許可を呼び、`RemoveItem` → 失敗なら `Unequip` → それでもだめなら `RemoveFromParent`。`RemoveItem` / `Unequip` は if・not の条件内で呼ぶと失敗時に取り外しごと巻き戻るので、結果を変数で受けてから調べる（[01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)）。
- **落とせないアイテム**: プレイヤー操作のドロップは Verse の `Drop` の上書きを通らない。次のどちらかにする。
  1. クラスデザイナーの「アイテムドロップを許可（`bAllowItemDrop`）」を使う（変更前は「上書きしない」。読み戻しは [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) の 2）。Verse に「落とせるか」を決める API は v43.12 時点では無い。
  2. 持ち物の移動の通知（`ChangeInventoryEvent`）を見て、落とせないアイテムがワールドに出たら次のフレームで元の持ち主へ拾い直す（持ち主を最初に持った人として覚え、別の人に渡ったら戻す）。ビルドで確認（v43.12）。`OnAddedToScene` で世界に出たこと（`GetRootAgent` が失敗）を見る形と、拾えなければ `RemoveFromParent` してから `AddItemDistribute` する順は実機では見ていない。クリーンアップで `RemoveItem` した物は世界に残らないので戻らない。
- 継承元のある prefab（武器のテンプレートなど）では、`item_component` を別 component に置き換えない。テンプレートの子の形から外れて検証エラーになる。標準の `item_component` の横に、拡張用の component（落とせなくする印）を足す。片側だけ確認（島の検証でエラー 0）。
- 「同じアイテムを持っていたら買えない（stackable は除く）」は、型で同種判定し、付与するアイテムに `stackable_component` が付いていれば見ない。

### 3. 区画の出入りで持ち物を消して作り直すと、使いかけの残量が戻る
- 入るたびに持ち物を消し、保存した個数から作り直すと、残量が満タンに戻る（使いかけの消耗アイテム）。
- `RemoveItem`（entity は消えない）で外した entity を人ごとに預かり（退出した人の分は捨てる）、出るときに「どの持ち物にも入っていないものだけ」戻す（リスポーン後に外れていればもう一度）。足りない分だけ保存個数から足す。残量を component に持たせておけば、同じ entity が戻れば残量も戻る。未検証（実装と読み戻しまで。実機では見ていない）。
- 島を出て入り直したときは保存した本数から作り直すので満タンになる。残量まで保存するなら、保存データの形を変える必要がある（追加のみ。[SaveDataOperations](SaveDataOperations.md)）。
- 預かり方式で見つかった実行時エラーの型:
  1. 置いた物が寿命で消えた後も縮める処理が触る → 待ちの後と毎フレームで `IsInScene` を確認する。
  2. アイテムが外れた後も spawn した処理が component の一覧を触る → `OnEndSimulation` で終了の印を立て、処理を「終了待ち」と race する。
  3. `OnBeginSimulation` から spawn したループが、component 終了後も動いて "not valid (pending kill)" → `OnSimulate` で回す。

### 4. 実行時に作ったアイテムは、原点から 150 m を超えて付与するとアイコン・名前が既定に戻る（片側だけ確認（v43.10）。Epic の既知の不具合報告とログの傾向が一致。修正効果は実機では見ていない）
- 原点から 15000cm より遠い所で、実行時に生成したアイテムを `AddItemDistribute` すると、アイコン等が既定の汎用武器になる（Epic の既知の不具合 FORT-1163708。カリング距離と一致）。参加直後のスポーンが 244〜250 m の島で、初回ロードのときに多発した。
- 回避: 持ち主のキャラの近くへ `item_component` を置いて（`PlaceInWorldAt`）から `AddItemDistribute` し、入らなければ `RemoveFromParent` で世界から外す。
- 関連: `icon_component` のテクスチャは遠いと読まれず、途中参加では距離に関係なく読まれない（Epic の既知の不具合 FORT-1133046）。
- 手順は「アイテムの位置を持ち主へ → `AddItemDistribute` → 入らなければ `RemoveFromParent`」を 1 つの関数（持ち主の近くで付与する入口）にまとめ、全経路をそこ経由にする。

### 5. チーム移動で持ち物が消える
- チームを移すとカスタムアイテムが持ち物から消えることがある → [TeamsAsIsolationZones](TeamsAsIsolationZones.md) の 5。

### 6. 1 つのフィールドに別の意味を持たせない（片側だけ確認（v43.10））
- 消耗アイテムの寿命を「スタック数 = 残り時間の単位数（例: 1 秒あたり 30）」にしたら、プレハブの既定は大きな数なのに、別の付与経路の `Count` が小さい値のままで、渡した直後にほぼ時間切れになった。
- 単位を変えたら、アイテムを付与する全経路を grep して揃える。別の意味を持たせず、専用の欄にする。

### 7. `Drop()` は近くの同種アイテムを 1 つにスタックして「消えた」ように見える（片側だけ確認（v43.10））
- ダイヤを 5 個 `Drop` したら 4 個が消え、位置もずれた。近くの同じアイテムが 1 個（スタック 4）にまとまっていた。
- `Drop` をやめ、シーンに置く方式（`AddEntities` + 位置）にすると 5 個とも残り、見え、上に乗ると標準の拾い処理で拾えた。

## アンチパターン
- 取り外しを `remove_item_query_event` のエラーで断って「落とせない」を作る。
- 古いクラスのアイテムの片付けを、新しいコード側でだけ書く。
- 区画の出入りのたびに持ち物を全部消して作り直す。
- 遠い場所で、実行時生成のアイテムをそのまま付与する。
- スタック数を、数量以外の意味（時間など）に流用する。

## 関連
- [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [SaveDataOperations](SaveDataOperations.md)

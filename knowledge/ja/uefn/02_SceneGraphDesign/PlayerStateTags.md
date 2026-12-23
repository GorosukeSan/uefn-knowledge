# プレイヤー状態タグ（文字列状態 ID ＋ 参照カウント）

> 要約: 「機能A中か」「機能B中か」の条件分岐があちこちに散らばったり、重なった範囲の片方を出ただけで状態が外れたりする人向けに、状態IDと参照カウントでまとめる方法を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した。v44.10 で確かめた点は「確認したこと」に書いた）

## 状態を直接聞き回ると困る

「今どこにいるか」「何をしているか」で、入力やUI、報酬の扱いを変えたい場面は多いです。機能ごとに「機能A中か」「機能B中か」を直接問い合わせると、条件分岐がキーごとに散らばってしまいます。

Verseの`tag`はentityに付くもので、`agent`もentityなのでプレイヤーにも付けられます（8を参照）。ただしtagは型なので、データで増やす状態や、付与元ごとの数え上げには向きません。

もう一つ困るのが、同じIDを複数のVolumeや活動が付け外しする場合です。状態は重複を持たない集合なので、片方を出た瞬間にIDが外れてしまいます。

そこで、状態をプレイヤー単位の文字列IDの集合で表します。可否はRequired / Disallowedで宣言的に判定し、重なる付与元は参照カウントで管理します。

## 作り方

### 1. 状態IDを定数化し、条件は宣言的に

プレイヤー管理のcomponentが、`[player][]string`を持ちます。IDは`"featureA"`や`"featureB.playing"`のような文字列で、定数ファイルにまとめておきます。

入力キー、分析、報酬のルールは、`RequiredIDs`（全部必要）と`DisallowedIDs`（1つでもあれば不可）で条件にします。キーごとのVerseの分岐は書きません。

メニューを開けるかどうか、開いているメニューの自動クローズ、HUDの入口の表示は、**同じDisallowedIDsを読む**ようにしましょう。

### 2. 活動ごとに専用IDを持つ

共通のIDを複数の活動で付け外しすると、片方が終わっただけで他方の制限が外れてしまいます。活動A・B・Cには、参加中だけの専用IDを持たせます。

退出、終了、強制リセットのときは、必ず外してください。外し忘れると、毎回出口へ飛ばされる、といったことが起きます。

### 3. 重なる付与元は参照カウント

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# プレイヤー管理側（自作）。状態 ID の付け外しの入口
player_state_registry<public> := class:
    AddState<public>(P:player, StateID:string):void = {}
    RemoveState<public>(P:player, StateID:string):void = {}

# 付与元（例: Volume）側の component。入退場の通知を受ける側が OnEnter / OnLeave を呼ぶ
zone_state_component<public> := class<final_super>(component):
    @editable
    StateID:string = "zone"

    var InsideCount:[player]int = map{}
    Registry:player_state_registry = player_state_registry{}

    OnEnter<public>(P:player):void =
        N := InsideCount[P] or 0
        if (set InsideCount[P] = N + 1) {}
        if (N = 0) then Registry.AddState(P, StateID)     # 0→1 でだけ付与

    OnLeave<public>(P:player):void =
        N := InsideCount[P] or 0
        if (N > 0, set InsideCount[P] = N - 1) {}
        if (N = 1) then Registry.RemoveState(P, StateID)  # 1→0 でだけ除去
```
（型チェック済み・v44.00）

zoneに入った回数を数えるコードです。0から1になったときだけ状態を付け、1から0になったときだけ外します。同じcomponentに通知するVolumeが重なっていても、片方を出ただけでは外れません。

退出、最終撃破、リスポーン、強制テレポート、ラウンド終了のときも、Leave扱いにします。入退場のイベントが来ないケースがあるためです。

子のVolumeはenableableにします。無効中も入退場は覚えておき、有効にしたときに中の人へ反映します。UI用の入力マッピングの付け外しも、同じ参照カウントの方式です。

参照カウントや所有者キーのような、付与元ごとの所有権が無い作りだと、登録前に入場イベントが来た場合に状態がずれます。これは静的解析からの指摘で、まだ確かめていません。

### 4. 階層ID

ID componentが、直近の親entityのID componentを`.`でつないで、`Group.Item`のようなIDを作ります。間にID componentの無いentityを挟むと、前置きが消えてしまいます。

配置を複製した場合は、必ずIDを変えてください。参照する側は、entity参照で持ちます（[EditableDesign](EditableDesign.md)）。

### 5. 変化は差分で報告する

状態更新のイベントを受けたreporterが、前回の集合との差分を、enteredとexitedとして送ります。通知を取りこぼしても、次の通知で辻つまが合います。

### 6. 配信はscene_eventと公開eventの二経路

タグ付きのentityをキャッシュして送るscene_eventは、実行時に生成したentityには届きません。そのため、公開の`event(tuple(player, []string))`も一緒に用意します（[SceneEventRouting](SceneEventRouting.md)）。

### 7. 別解: enumの状態 ＋ 変更イベント

プレイヤーごとのコントローラーに、`player_state`のenumと`StateChangedEvent`を持たせる方法もあります。同時に複数の状態は持てませんが、シンプルです（[PerPlayerEntityPattern](PerPlayerEntityPattern.md)）。

### 8. agentに付けたtagはリスポーンで消えない（確認済み（v44.10））

`Agent.GetFortCharacter[].GetEntity[]`で取れるキャラクターのentityは、リスポーンで別のentityに替わります。そこに付けたtagは残りませんが、agentに付けたtagは残りました。

つまり、リスポーンをまたぐ状態はagentに、その体だけの状態はキャラクターに付けます。

付与元が重なる場合は、`AddTag`が返す`tag_key`を付与元ごとに持っておきます。`RemoveTag[Key]`で、自分の分だけを外せます。`RemoveAllTags`は同じ型を全部外すので注意してください。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

player_state_tag := class<abstract><castable>(tag){}
state_in_shop := class<final><concrete>(player_state_tag){}

shop_state_component := class<final_super>(component):
    var Keys:[agent]tag_key = map{}

    # 呼ぶ側: 入場の通知を受ける処理から呼ぶ
    EnterShop<public>(Agent:agent):void =
        if (not Keys[Agent]):
            Key := Agent.AddTag(state_in_shop{})
            if (set Keys[Agent] = Key) {}

    # 自分が付けた分だけ外す
    LeaveShop<public>(Agent:agent):void =
        if (Key := Keys[Agent], Agent.RemoveTag[Key]):
            var Rest:[agent]tag_key = map{}
            for (A -> K : Keys, A <> Agent):
                if (set Rest[A] = K) {}
            set Keys = Rest

    IsInShop<public>(Agent:agent)<decides><transacts>:void =
        Agent.ContainsTag[state_in_shop]
```
（型チェック済み・v44.10）

お店の中にいる状態をagentのtagで表した例です。入場の通知でEnterShopを呼び、付けたときのKeyを覚えておいて、LeaveShopで自分の分だけ外しています。

## やりがちな失敗

Volumeごとに状態IDを直接付け外ししたり、複数の活動で同じ汎用IDを共有したりすると、制限が意図せず外れます。退出やリスポーンの経路で、状態IDを外し忘れるのも避けましょう。

## 確認したこと
- 確認済み（v44.10）: リスポーンでキャラクターのentityが替わり、そこに付けたtagは残らず、agentに付けたtagは残ること。
- 未検証: このページの設計パターン。API名は、v43.00のdigestの宣言と照合しています。
- 未検証: 3の「所有権が無い方式では状態がずれる」という話。静的解析からの指摘です。

## 関連
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)

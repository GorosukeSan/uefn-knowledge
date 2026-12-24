# timeline_update_interrupt
> 要約: [timeline](../timeline/README.md)の進行を途中で止めるときに、要素が返す理由です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
点の`Update`や区間の`Begin`・`Update`は、`?timeline_update_interrupt`を返します。`false`なら続行、`option{timeline_update_interrupt{}}`ならそこで停止です。止めると、その後ろの要素は呼ばれず、`timeline`の`Update`がこの理由をエラーとして返します。

何のために止めたかを呼ぶ側に伝えたいときは、継承して自分の型にします。

## 使い方
選択肢が出たところで会話を止める点と、止まった理由を調べる側です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

choice_interrupt := class(timeline_update_interrupt){}

choice_point := class(timeline_element_point):
    Update<override>():?timeline_update_interrupt =
        option{choice_interrupt{}}

Advance(Talk:timeline, Range:timeline_update_range):void =
    Result := Talk.Update(Range)
    if (choice_interrupt[Result.GetError[]?]):
        Print("Waiting for a choice")
```

## 動きと注意点
止めても、始まっている区間の`End`は呼ばれません。そのまま再開しないなら、`timeline`の`End`を呼んで片付けます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Class that indicates the reason behind why a timeline's update was interrupted.
timeline_update_interrupt<native><public> := class:
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）

## 関連
- [timeline](../timeline/README.md)
- [timeline_element_point](../timeline_element_point/README.md)

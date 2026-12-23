# 真っ暗な画面を作り、揺らぐ懐中電灯だけで照らす

> 要約: 太陽を切っても真っ暗にならない、という場合の暗闇の作り方と、揺らぐ懐中電灯の作り方です。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（エディタの撮影。実機の暗さ・揺らぎ・負荷は未確認）

## 太陽を切るだけでは暗くならない

ホラーや潜入の画面を作ろうとして太陽だけを切っても、空・スカイライト・霧が残っていると真っ暗になりません。さらに自動露出のままだと、暗い画面に合わせて明るく補正されて、暗闇にならないかもしれません。

そこで、Day Sequenceデバイスで太陽・空・霧を切り、露出をManualに固定して、`spot_light_component`を懐中電灯にします。なお、ライト・空・露出は全員共通なので、人ごとには変えられません（[LightingAndNonLumen](LightingAndNonLumen.md)の5）。

## やり方

### 1. 暗くするのは2段構え

1. day_sequence_deviceで、太陽・スカイライト・空（大気とスカイボックス）・霧を上書きして無効にします。範囲（Use Volume）はオフです。
2. 範囲なし（Unbound）のポストプロセスボリュームを優先度高めで置きます。露出をManual、Apply Physical Camera Exposureをオフ、補正を0にします。

最初から暗くしたい見た目は、詳細パネルで決めてください。Verseから書いた値は、ラウンドの終わりに詳細パネルの値へ戻ります（digestの説明）。

なお、MCPでこのデバイスの値を書いても、エディタの画面は明るいままでした（`Preview In Editor`をオンにしても同じです）。実機で暗くなるかは確かめていません。

### 2. エディタで暗闇を確かめるには、仮の空を一時的に隠す

エディタの太陽と空は、レベルに保存されない仮の`DaySequenceActor`が持っていて、アクタの一覧には出てきません。Pythonの`unreal.ObjectIterator(unreal.SceneComponent)`でその中の部品を探し、`set_visibility(False, False)`にして撮ります。撮り終わったら戻してください。

明るさは、本番と同じカンデラと角度のスポットライトを仮に置いて、撮り比べます。**仮のライトは保存前に必ず消してください**。`CaptureEditorViewport`では、露出の補正値0と2の違いが画像に出ました。

### 3. 懐中電灯は`spot_light_component`を体のentityの子に付ける

（型チェック済み・v44.00）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Random }
using { /Verse.org/SpatialMath }

# 置き場所: キャラクターに追従させる entity に付ける。灯りの子 entity を作り、揺らがせる
flashlight_component<public> := class<final_super>(component):
    @editable
    BaseIntensity:float = 600.0

    OnSimulate<override>()<suspends>:void =
        Lamp := entity{}
        Light := spot_light_component{Entity := Lamp}
        set Light.AttenuationRadius = option{3500.0}
        set Light.OuterConeAngleDegrees = 24.0
        set Light.CastShadows = true
        Lamp.AddComponents(array{Light})
        Entity.AddEntities(array{Lamp})
        # component が止まるときに灯りを消す
        defer:
            Lamp.RemoveFromParent()
        Phase := GetRandomFloat(0.0, 6.28)
        loop:
            Time := GetSimulationElapsedTime() + Phase
            # 周期の合わない sin を掛けて、そろわない揺らぎにする
            Wobble := Abs(Sin(Time * 7.3) * Sin(Time * 2.9))
            set Light.Intensity = BaseIntensity * (1.0 - 0.15 * Wobble)
            Sleep(0.05)
```

灯り用の子entityを作って、強さを周期の合わないsinで揺らしています。deferを書いているので、componentが止まるときに灯りも消えます。

露出Manual・補正0での目安は、手持ちが600 cd・半径3500 cm・外側24度です。900 cdだと3 m先の壁が白く飛びました。敵は450 cd・外側45度です。影が無いと光が壁を突き抜けるので、`CastShadows = true`にしてください。

光源は、目から45 cmほど前に出します。体の中に置くと、自分の影で暗くなってしまいます。キャラクターのentityの子にして、視線のyawと体のyawの差と、視線のpitchを、親から見た向きとして入れます。体の向きの追従は親に任せます（遅れがあるかは確かめていません）。

倒されると体が変わるので、`IsActive[]`が失敗したら外して、出てきたら付け直してください。敵の灯りは、**照らす範囲を視界の範囲（角度・距離）から作る**のがオススメです。「光に入ると見つかる」が見た目で分かって、値を二重に持たずに済みます。

### 4. 不安定さは3つを重ねる

懐中電灯らしい不安定さは、細かな揺らぎ、瞬き、手ぶれの3つを重ねて作ります。

- 細かな揺らぎは、周期の合わないsinを掛け合わせて、乱数を少し足します。
- 瞬きは、平均7〜9秒おきに、2〜5回、0.04〜0.12秒だけ暗くします。間隔も乱数にします。
- 手ぶれは、向きに1度ほどのsinを足します。

そろって揺れると作り物に見えるので、1本ごとに位相をずらしてください。書き換えは手持ちが0.05秒、敵が0.1秒おきです。本数が増えるほど間を空けます（負荷はまだ測っていません）。

ちなみに、classのフィールドの既定値で`GetRandomFloat`を呼ぶとV3582になります。実行時に値を決めて渡してください。

### 5. 暗い画面では、マップにも明かりが要る

map_capture_sourceは実際の景色を写すので、暗闇では壁も見えなくなりそうです（未検証です）。壁の上に、上だけを向いたUnlitの板を置くと、真上からだけ見える見取り図になります。

目線より低い箱に板を置くと、暗闇で光って見えてしまいます。3 m以上の壁だけに付けましょう。

### 6. 「真っ暗」から「少し見える」へは、弱い上からの光を足す

露出の補正を上げると、光の無い所は黒いままで、懐中電灯が当たる所だけが白くなります。少し見えるようにしたい場合は、影を落とさないポイントライトを、高い所に1つ置いてください。

露出Manual・補正0、高さ60 m・半径140 mでの目安は、1200 cdで床がかすかに、2600 cdで床と箱の形がうっすら、5000 cdで月夜ほどです。懐中電灯（450 cd）は目立ったままです。真上からの光なので、壁の側面は暗いまま残ります。

## やってしまいがちなこと

太陽だけを切って露出を自動のままにすると、暗くならないかもしれません。仮に隠した空や仮のライトは、戻してから保存してください。

懐中電灯を全部同じ式・同じ位相で揺らすと、作り物に見えてしまいます。

## 確認したこと
- 片側だけ確認: このページは、エディタの撮影で確かめた内容です。実機の暗さ・揺らぎ・負荷は未確認です。
- 片側だけ確認（v44.00、エディタ）: 2の仮の空の隠し方と、6の弱い光の目安。
- 未検証: 1のMCPでデバイスの値を書いた後、実機で暗くなるか。
- 未検証: 3の体の向きの追従の遅れ、4の負荷、5の暗闇でのマップの写り方。

## 関連
- [LightingAndNonLumen](LightingAndNonLumen.md)
- [MapVerseApi](MapVerseApi.md)
- [DepthScanWave](DepthScanWave.md)

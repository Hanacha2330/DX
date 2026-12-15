// DirectXMath 拡張辞典（行列・カメラ投影・クォータニオン・平面・当たり判定・色計算: 19項目）
// Classic script (file:// 対応・ES Modules 非使用)
window.DX_DATA = window.DX_DATA || {};
window.DX_DATA.functions = window.DX_DATA.functions || [];

Array.prototype.push.apply(window.DX_DATA.functions, [
  // =========================================================================
  // 1. 行列: 単位・移動・拡大行列
  // =========================================================================
  {
    id: "dxmath-matrix-srt",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixIdentity / XMMatrixTranslation / XMMatrixScaling（移動・拡大行列）",
    signature: "XMMATRIX XMMatrixIdentity()\nXMMATRIX XMMatrixTranslation(float OffsetX, float OffsetY, float OffsetZ)\nXMMATRIX XMMatrixScaling(float ScaleX, float ScaleY, float ScaleZ)",
    keywords: ["XMMatrixIdentity", "XMMatrixTranslation", "XMMatrixScaling", "行列", "移動行列", "拡大行列", "単位行列", "位置", "スケール"],
    oneLiner: "3Dモデルを「移動（Translation）」させたり「拡大・縮小（Scaling）」させたりするための 4×4 [[行列]] を作ります。",
    formula: {
      expression: "位置 (x, y, z, 1) に下の「移動行列」を左から掛けると → (x + tx, y + ty, z + tz, 1)\n位置 (x, y, z, 1) に「拡大行列」を掛けると → (x × sx, y × sy, z × sz, 1)",
      matrix: [
        ["1", "0", "0", "0"],
        ["0", "1", "0", "0"],
        ["0", "0", "1", "0"],
        ["tx", "ty", "tz", "1"]
      ],
      note: "上は「移動行列」の中身です。DirectXMath は行ベクトル方式なので、4行目に移動量 (tx, ty, tz) が入ります。拡大行列では斜め対角に (sx, sy, sz, 1) が入ります。"
    },
    explanation: "`XMMatrixIdentity()` は「何もしない（1倍・移動0・回転0）」という基準の単位行列を作ります。初期化時は必ず `Identity` を入れておき、実際の描画前に `Translation` や `Scaling` で動かします。",
    params: [
      { name: "OffsetX, OffsetY, OffsetZ", desc: "X・Y・Z 方向への移動量（ワールド座標）" },
      { name: "ScaleX, ScaleY, ScaleZ", desc: "X・Y・Z 方向の拡大率（元の大きさが 1.0f、2倍なら 2.0f）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildMoveAndScale(XMFLOAT3 pos, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);
    // 拡大してから移動（S * T）
    return S * T;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildMoveAndScale(XMFLOAT3 pos, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);
    // 拡大してから移動（S * T）
    return S * T;
}`
      }
    },
    tips: "掛け算の順番が「移動 → 拡大」になると、移動距離まで拡大されて意図しない場所へ飛んでしまいます。基本は **Scale → Rotate → Translate（S * R * T）** の順です。",
    terms: ["行列", "XMMATRIX", "XMFLOAT3"],
    related: [
      { id: "dxmath-matrix-rot", label: "XMMatrixRotationX/Y/Z（回転行列）" },
      { id: "dxmath-matrix-ops", label: "XMMatrixMultiply / Transpose（行列合成）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 2. 行列: 回転行列
  // =========================================================================
  {
    id: "dxmath-matrix-rot",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixRotationX / Y / Z / XMMatrixRotationRollPitchYaw（回転行列）",
    signature: "XMMATRIX XMMatrixRotationY(float Angle)\nXMMATRIX XMMatrixRotationRollPitchYaw(float Pitch, float Yaw, float Roll)",
    keywords: ["XMMatrixRotationX", "XMMatrixRotationY", "XMMatrixRotationZ", "XMMatrixRotationRollPitchYaw", "回転", "回転行列", "Pitch", "Yaw", "Roll", "ラジアン"],
    oneLiner: "モデルを X軸・Y軸・Z軸まわりに回転させる 4×4 [[行列]] を作ります。引数の角度は必ず[[ラジアン]]で渡します。",
    formula: {
      expression: "例: Z軸まわり回転 (x', y') = ( x cosθ - y sinθ ,  x sinθ + y cosθ )",
      matrix: [
        ["cosθ", "sinθ", "0", "0"],
        ["-sinθ", "cosθ", "0", "0"],
        ["0", "0", "1", "0"],
        ["0", "0", "0", "1"]
      ],
      note: "上は Z 軸回転行列です。三角関数 cos と sin の組み合わせで、点の原点からの距離を保ったままクルッと回します。"
    },
    explanation: "キャラクターの左右の向き（首振り）を変えるなら Y 軸回転 `XMMatrixRotationY`、飛行機の姿勢のように3軸まとめて回すなら `XMMatrixRotationRollPitchYaw(Pitch, Yaw, Roll)` を使います。Pitch=X軸(上下首振り)、Yaw=Y軸(左右向き)、Roll=Z軸(横傾き) です。",
    params: [
      { name: "Angle", desc: "回転させる角度（ラジアン単位。XMConvertToRadians で変換する）" },
      { name: "Pitch, Yaw, Roll", desc: "X軸・Y軸・Z軸の回転角（ラジアン。順番は Roll → Pitch → Yaw で適用）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildWorldMatrix(XMFLOAT3 pos, XMFLOAT3 rotDeg, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX R = XMMatrixRotationRollPitchYaw(
        XMConvertToRadians(rotDeg.x),
        XMConvertToRadians(rotDeg.y),
        XMConvertToRadians(rotDeg.z)
    );
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);

    // 1.拡大 → 2.回転 → 3.移動 の順で掛ける
    return S * R * T;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildWorldMatrix(XMFLOAT3 pos, XMFLOAT3 rotDeg, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX R = XMMatrixRotationRollPitchYaw(
        XMConvertToRadians(rotDeg.x),
        XMConvertToRadians(rotDeg.y),
        XMConvertToRadians(rotDeg.z)
    );
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);

    // 1.拡大 → 2.回転 → 3.移動 の順で掛ける
    return S * R * T;
}`
      }
    },
    tips: "3Dゲームでは「Y軸が上」なので、地面を走る車のハンドル操作やキャラの振り向きは `XMMatrixRotationY` を一番よく使います。",
    terms: ["行列", "XMMATRIX", "ラジアン"],
    related: [
      { id: "dxmath-angle-conv", label: "XMConvertToRadians（度→ラジアン変換）" },
      { id: "dxmath-matrix-srt", label: "XMMatrixTranslation / Scaling（移動・拡大）" },
      { id: "dxmath-matrix-rot-axis", label: "XMMatrixRotationAxis（任意の軸まわり回転）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 3. 行列: 任意軸回転行列
  // =========================================================================
  {
    id: "dxmath-matrix-rot-axis",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixRotationAxis / XMMatrixRotationNormal（任意の軸まわり回転行列）",
    signature: "XMMATRIX XMMatrixRotationAxis(FXMVECTOR Axis, float Angle)\nXMMATRIX XMMatrixRotationNormal(FXMVECTOR NormalAxis, float Angle)",
    keywords: ["XMMatrixRotationAxis", "XMMatrixRotationNormal", "任意軸", "回転", "ロドリゲス", "タイヤ", "坂道"],
    oneLiner: "X/Y/Z 軸に限らず、自分が指定した好きな方向の軸（ベクトル）を中心に回転する行列を作ります。",
    formula: {
      expression: "v' = v·cosθ + (n × v)·sinθ + n·(n · v)·(1 - cosθ)\n※ n は長さ1の回転軸ベクトル（ロドリゲスの回転公式）",
      note: "坂道を転がるタイヤの回転軸や、斜めに傾いたドアの蝶番（ちょうつがい）のように自由な軸を中心に回せます。"
    },
    explanation: "`XMMatrixRotationAxis` は軸ベクトルを自動で[[単位ベクトル]]へ正規化してから計算するため安全です。すでに正規化済み（長さ 1.0）とわかっている軸を使うときは `XMMatrixRotationNormal` を使うと少し高速です。",
    params: [
      { name: "Axis / NormalAxis", desc: "回転の中心軸になるベクトル（0 ベクトルは不可）" },
      { name: "Angle", desc: "回転する角度（[[ラジアン]]）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX RotateAroundSlopeAxis(FXMVECTOR slopeRightAxis, float wheelDeg) {
    // 坂の横方向ベクトルを軸にタイヤを回す
    return XMMatrixRotationAxis(slopeRightAxis, XMConvertToRadians(wheelDeg));
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX RotateAroundSlopeAxis(FXMVECTOR slopeRightAxis, float wheelDeg) {
    // 坂の横方向ベクトルを軸にタイヤを回す
    return XMMatrixRotationAxis(slopeRightAxis, XMConvertToRadians(wheelDeg));
}`
      }
    },
    tips: "地面の傾斜に合わせてキャラを傾けたいときは、上方向 `(0,1,0)` と地面の[[法線]]の[[外積]]で回転軸を求め、この関数に渡します。",
    terms: ["行列", "単位ベクトル", "ラジアン", "法線", "外積"],
    related: [
      { id: "dxmath-matrix-rot", label: "XMMatrixRotationX/Y/Z（X/Y/Z軸回転）" },
      { id: "dxmath-quat-collision", label: "XMQuaternionRotationAxis（クォータニオン版）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 4. 行列: 合成・転置・逆行列
  // =========================================================================
  {
    id: "dxmath-matrix-ops",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixMultiply / XMMatrixTranspose / XMMatrixInverse（合成・転置・逆行列）",
    signature: "XMMATRIX XMMatrixMultiply(FXMMATRIX M1, CXMMATRIX M2)\nXMMATRIX XMMatrixTranspose(FXMMATRIX M)\nXMMATRIX XMMatrixInverse(XMVECTOR* pDeterminant, FXMMATRIX M)",
    keywords: ["XMMatrixMultiply", "XMMatrixTranspose", "XMMatrixInverse", "行列", "掛け算", "合成", "WVP", "行列の転置", "逆行列"],
    oneLiner: "複数の行列を1つに合体（Multiply）、シェーダー用に縦横入れ替え（Transpose）、元の座標に戻す逆変換（Inverse）を行います。",
    formula: {
      expression: "合成 (Multiply):  WVP = World × View × Projection  （各行と各列の内積）\n転置 (Transpose): Mᵀ[row][col] = M[col][row]          （縦と横を入れ替える）\n逆行列 (Inverse): M × M⁻¹ = Identity                 （変換を打ち消して元に戻す）",
      note: "行列は `M1 * M2` と `M2 * M1` で結果がまったく変わります。DirectXMath では「やりたい順番そのままに左から右へ掛ける」のが鉄則です。"
    },
    explanation: "ワールド行列・ビュー行列・プロジェクション行列を `XMMatrixMultiply`（または `*`）で1枚の WVP 行列にまとめると、シェーダー側で頂点ごとに行列を1回掛けるだけで済みます。そして[[定数バッファ]]へ送る直前に [[行列の転置]]（`XMMatrixTranspose`）を行うのを忘れないようにしましょう。",
    params: [
      { name: "M1, M2", desc: "順番に合成したい2つの行列（M1 の後に M2 を適用）" },
      { name: "M", desc: "転置または逆行列を求めたい XMMATRIX" },
      { name: "pDeterminant", desc: "行列式が不要な場合は nullptr を渡せる" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT4X4 MakeShaderWVP(FXMMATRIX world, CXMMATRIX view, CXMMATRIX proj) {
    // 1. ワールド → ビュー → プロジェクション の順に合成
    XMMATRIX wvp = XMMatrixMultiply(XMMatrixMultiply(world, view), proj);

    // 2. HLSL (既定の列優先) に渡すため転置する
    XMMATRIX transposed = XMMatrixTranspose(wvp);

    XMFLOAT4X4 out;
    XMStoreFloat4x4(&out, transposed);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT4X4 MakeShaderWVP(FXMMATRIX world, CXMMATRIX view, CXMMATRIX proj) {
    // 1. ワールド → ビュー → プロジェクション の順に合成
    XMMATRIX wvp = XMMatrixMultiply(XMMatrixMultiply(world, view), proj);

    // 2. HLSL (既定の列優先) に渡すため転置する
    XMMATRIX transposed = XMMatrixTranspose(wvp);

    XMFLOAT4X4 out;
    XMStoreFloat4x4(&out, transposed);
    return out;
}`
      }
    },
    tips: "「画面が真っ黒で何も出ない」原因の上位が、[[定数バッファ]]へ送る前の `XMMatrixTranspose` 忘れです（または HLSL 側に `row_major float4x4` と書けば転置不要にできます）。",
    terms: ["行列", "XMMATRIX", "行列の転置", "定数バッファ", "HLSL"],
    related: [
      { id: "dxmath-matrix-camera", label: "XMMatrixLookAtLH / PerspectiveFovLH（カメラと投影）" },
      { id: "dx-update-cbuffer", label: "UpdateSubresource / Map（定数バッファ更新）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 5. 行列: 分解（Decompose）と行列式（Determinant）
  // =========================================================================
  {
    id: "dxmath-matrix-determinant",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixDecompose / XMMatrixDeterminant（行列から拡大・回転・位置を分解）",
    signature: "bool XMMatrixDecompose(XMVECTOR* outScale, XMVECTOR* outRotQuat, XMVECTOR* outTrans, FXMMATRIX M)\nXMVECTOR XMMatrixDeterminant(FXMMATRIX M)",
    keywords: ["XMMatrixDecompose", "XMMatrixDeterminant", "分解", "逆行列", "行列式", "拡大率", "位置取り出し", "姿勢"],
    oneLiner: "合体済みのワールド行列から「拡大率 (Scale)・回転 ([[クォータニオン]])・位置 (Translation)」を元のパーツへ分解します。",
    formula: {
      expression: "M = S × R × T  ──(XMMatrixDecompose)──▶  outScale, outRotQuat, outTrans\n※ det(M) == 0 のときは拡大率 0 を含み逆行列が作れない",
      note: "FBX などの 3D モデルデータから読み込んだ行列の中身を、「位置・回転・スケール」に分けて確認・編集したいときに使います。"
    },
    explanation: "`XMMatrixDecompose` は 4×4 行列から Scale・Rotation・Translation を逆算して取り出します。`XMMatrixDeterminant` は行列式を計算し、0 に近いときは「潰れていて `XMMatrixInverse` で逆行列が作れない行列」だと判定できます。",
    params: [
      { name: "outScale / outRotQuat / outTrans", desc: "取り出された拡大・回転(クォータニオン)・平行移動の受け取り先[[ポインタ]]" },
      { name: "M", desc: "分解・判定したい 4×4 行列" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

bool ExtractTransform(FXMMATRIX worldMat, XMFLOAT3& outPos) {
    XMVECTOR scale, rotQuat, trans;
    if (!XMMatrixDecompose(&scale, &rotQuat, &trans, worldMat)) {
        return false; // 拡大率0などで分解不可
    }
    XMStoreFloat3(&outPos, trans);
    return true;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

bool ExtractTransform(FXMMATRIX worldMat, XMFLOAT3& outPos) {
    XMVECTOR scale, rotQuat, trans;
    if (!XMMatrixDecompose(&scale, &rotQuat, &trans, worldMat)) {
        return false; // 拡大率0などで分解不可
    }
    XMStoreFloat3(&outPos, trans);
    return true;
}`
      }
    },
    tips: "行列から「位置だけ」を取り出したいときは、`worldMat.r[3]` をそのまま `XMStoreFloat3(&outPos, worldMat.r[3])` として取る方がずっと速いです。",
    terms: ["行列", "XMMATRIX", "クォータニオン", "ポインタ"],
    related: [
      { id: "dxmath-matrix-srt", label: "XMMatrixTranslation / Scaling（パーツから行列作成）" },
      { id: "dxmath-matrix-ops", label: "XMMatrixInverse（逆行列）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6. ベクトルを行列で変換（座標点）
  // =========================================================================
  {
    id: "dxmath-vector-transform-coord",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3TransformCoord（3D座標点に行列の移動・回転・拡大を適用）",
    signature: "XMVECTOR XMVector3TransformCoord(FXMVECTOR V, FXMMATRIX M)",
    keywords: ["XMVector3TransformCoord", "座標変換", "行列変換", "ローカル座標", "ワールド座標", "頂点変換"],
    oneLiner: "3Dの「点 (座標)」に対して、[[行列]]（移動・回転・拡大・カメラなど）を掛け算して変換後の座標を出します。",
    formula: {
      expression: "入力 (x, y, z) を (x, y, z, 1) として行列 M と掛ける:\n(x', y', z', w') = (x, y, z, 1) × M   →   結果 = (x'/w', y'/w', z'/w')",
      note: "w = 1 として計算するため「移動 (tx, ty, tz)」もしっかり反映され、投影行列を掛けた後の w 除算（遠近感）も自動で行います。"
    },
    explanation: "たとえば「戦車の砲塔の先っぽ（ローカル座標 `(0, 1, 2)`）」がワールド空間のどこにあるかを知りたいとき、砲塔のワールド行列を `XMVector3TransformCoord` で掛けるだけで発射位置が求まります。",
    params: [
      { name: "V", desc: "変換したい 3D の点（ローカル座標など）" },
      { name: "M", desc: "適用したい変換行列（ワールド行列など）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 GetMuzzleWorldPos(FXMMATRIX tankWorld) {
    // 戦車ローカルで「前2m・上1.2m」の砲口位置をワールド座標へ変換
    XMVECTOR localMuzzle = XMVectorSet(0.0f, 1.2f, 2.0f, 1.0f);
    XMVECTOR worldMuzzle = XMVector3TransformCoord(localMuzzle, tankWorld);

    XMFLOAT3 out;
    XMStoreFloat3(&out, worldMuzzle);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 GetMuzzleWorldPos(FXMMATRIX tankWorld) {
    // 戦車ローカルで「前2m・上1.2m」の砲口位置をワールド座標へ変換
    XMVECTOR localMuzzle = XMVectorSet(0.0f, 1.2f, 2.0f, 1.0f);
    XMVECTOR worldMuzzle = XMVector3TransformCoord(localMuzzle, tankWorld);

    XMFLOAT3 out;
    XMStoreFloat3(&out, worldMuzzle);
    return out;
}`
      }
    },
    tips: "座標ではなく「前向き方向」「法線」など移動させたくない向きを変換するときは、次の `XMVector3TransformNormal` を使ってください。",
    terms: ["行列", "XMVECTOR", "XMMATRIX"],
    related: [
      { id: "dxmath-vector-transform-normal", label: "XMVector3TransformNormal（向き・法線の変換）" },
      { id: "dxmath-vector-project", label: "XMVector3Project（画面ピクセル座標へ変換）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 7. ベクトルを行列で変換（向き・法線）
  // =========================================================================
  {
    id: "dxmath-vector-transform-normal",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3TransformNormal（向き・法線ベクトルに行列の回転だけ適用）",
    signature: "XMVECTOR XMVector3TransformNormal(FXMVECTOR V, FXMMATRIX M)",
    keywords: ["XMVector3TransformNormal", "方向変換", "法線", "前方向", "Forward", "ワールド変換", "回転のみ"],
    oneLiner: "「向き（方向ベクトル・[[法線]]）」に対して、行列の**移動成分を無視して**回転・拡大部分だけを掛けます。",
    formula: {
      expression: "入力 (x, y, z) を (x, y, z, 0) として行列 M と掛ける:\n(x', y', z', 0) = (x, y, z, 0) × M   （4行目の平行移動 tx, ty, tz は掛からない）",
      note: "w = 0 として計算するため、キャラクターがどれだけ遠く `(1000, 0, 500)` に移動していても「前向きベクトル」の座標がズレません。"
    },
    explanation: "キャラクターのローカル前方向 `(0, 0, 1)` から、ワールド空間で今向いている方向を求めたいときに大活躍します。移動まで足されてしまうと向きが壊れるので、方向・[[法線]]には必ず `TransformNormal` を使います。",
    params: [
      { name: "V", desc: "変換したい向きベクトル（例: (0, 0, 1)）" },
      { name: "M", desc: "回転を含む変換行列（ワールド行列など）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 GetForwardDirection(FXMMATRIX worldMat) {
    // 左手座標系の基本の前方向 (0, 0, 1) を回転だけで変換して正規化
    XMVECTOR localForward = XMVectorSet(0.0f, 0.0f, 1.0f, 0.0f);
    XMVECTOR worldForward = XMVector3Normalize(XMVector3TransformNormal(localForward, worldMat));

    XMFLOAT3 out;
    XMStoreFloat3(&out, worldForward);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 GetForwardDirection(FXMMATRIX worldMat) {
    // 左手座標系の基本の前方向 (0, 0, 1) を回転だけで変換して正規化
    XMVECTOR localForward = XMVectorSet(0.0f, 0.0f, 1.0f, 0.0f);
    XMVECTOR worldForward = XMVector3Normalize(XMVector3TransformNormal(localForward, worldMat));

    XMFLOAT3 out;
    XMStoreFloat3(&out, worldForward);
    return out;
}`
      }
    },
    tips: "行列に拡大・縮小（特に X/Y/Z で異なる倍率）が入っているときは、変換後の向きベクトルの長さが 1 ではなくなるため `XMVector3Normalize` しておくと安全です。",
    terms: ["法線", "行列", "単位ベクトル", "左手座標系"],
    related: [
      { id: "dxmath-vector-transform-coord", label: "XMVector3TransformCoord（位置座標の変換）" },
      { id: "dxmath-vector-normalize", label: "XMVector3Normalize（長さ1に正規化）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 8. 3D ⇔ 画面ピクセル座標変換
  // =========================================================================
  {
    id: "dxmath-vector-project",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Project / XMVector3Unproject（3D座標 ⇔ 画面ピクセル座標）",
    signature: "XMVECTOR XMVector3Project(FXMVECTOR V, float ViewportX, float ViewportY, float ViewportWidth, float ViewportHeight, float ViewportMinZ, float ViewportMaxZ, FXMMATRIX Projection, CXMMATRIX View, CXMMATRIX World)\nXMVECTOR XMVector3Unproject(...)",
    keywords: ["XMVector3Project", "XMVector3Unproject", "スクリーン座標", "画面座標", "マウスピッキング", "HPバー", "名前表示", "レイ"],
    oneLiner: "3D空間の敵の位置を「画面上のピクセル座標 (例: x=640, y=320)」に変換（Project）したり、逆にマウスのクリック座標から 3D 光線（Unproject）を作ったりします。",
    formula: {
      expression: "1. ndc = TransformCoord(V, World × View × Projection)  [-1〜+1]\n2. ScreenX = (ndc.x + 1) × 0.5 × Width + ViewportX\n   ScreenY = (1 - ndc.y) × 0.5 × Height + ViewportY",
      note: "`Project` は「敵の頭上に HP バーや名前 UI を出したい」とき、`Unproject` は「マウスでクリックした 3D オブジェクトを調べたい」ときに使います。"
    },
    explanation: "3D空間の座標を `Project` で 2D ピクセル座標に変換すれば、その位置にスプライトや文字を重ねられます。逆にマウスの `(mouseX, mouseY, 0.0f)` と `(mouseX, mouseY, 1.0f)` を `Unproject` して差を取れば、画面奥へ伸びるクリック用レイ（光線）が作れます。",
    params: [
      { name: "V", desc: "Project なら 3D 座標、Unproject なら画面座標 (x, y, z=0または1)" },
      { name: "ViewportX..MaxZ", desc: "ビューポート設定値（通常は 0, 0, 幅, 高さ, 0.0f, 1.0f）" },
      { name: "Projection / View / World", desc: "投影行列・ビュー行列・ワールド行列（3D座標をそのまま使うなら World は XMMatrixIdentity()）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// マウスの画面座標 (mx, my) から 3D レイ（出発点と向き）を作る
void ScreenToWorldRay(float mx, float my, float w, float h,
                      FXMMATRIX view, CXMMATRIX proj,
                      XMVECTOR& outOrigin, XMVECTOR& outDir) {
    XMMATRIX id = XMMatrixIdentity();
    XMVECTOR nearPt = XMVector3Unproject(XMVectorSet(mx, my, 0.0f, 1.0f), 0, 0, w, h, 0.0f, 1.0f, proj, view, id);
    XMVECTOR farPt  = XMVector3Unproject(XMVectorSet(mx, my, 1.0f, 1.0f), 0, 0, w, h, 0.0f, 1.0f, proj, view, id);
    outOrigin = nearPt;
    outDir    = XMVector3Normalize(XMVectorSubtract(farPt, nearPt));
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// マウスの画面座標 (mx, my) から 3D レイ（出発点と向き）を作る
void ScreenToWorldRay(float mx, float my, float w, float h,
                      FXMMATRIX view, CXMMATRIX proj,
                      XMVECTOR& outOrigin, XMVECTOR& outDir) {
    XMMATRIX id = XMMatrixIdentity();
    XMVECTOR nearPt = XMVector3Unproject(XMVectorSet(mx, my, 0.0f, 1.0f), 0, 0, w, h, 0.0f, 1.0f, proj, view, id);
    XMVECTOR farPt  = XMVector3Unproject(XMVectorSet(mx, my, 1.0f, 1.0f), 0, 0, w, h, 0.0f, 1.0f, proj, view, id);
    outOrigin = nearPt;
    outDir    = XMVector3Normalize(XMVectorSubtract(farPt, nearPt));
}`
      }
    },
    tips: "`XMVector3Project` の結果の `z` 値が `0.0 〜 1.0` の範囲外のときは、その物体がカメラの後ろや遠すぎて画面外にいる合図なので UI を非表示にできます。",
    terms: ["ビューポート", "行列", "単位ベクトル"],
    related: [
      { id: "dxmath-quat-collision", label: "TriangleTests::Intersects（レイと三角形の判定）" },
      { id: "dx-viewport", label: "RSSetViewports（ビューポート設定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 9. 行列: 鏡面反射 & 平面投影影
  // =========================================================================
  {
    id: "dxmath-matrix-shadow-reflect",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転・変換）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixReflect / XMMatrixShadow（鏡面反転・平面影行列）",
    signature: "XMMATRIX XMMatrixReflect(FXMVECTOR ReflectionPlane)\nXMMATRIX XMMatrixShadow(FXMVECTOR ShadowPlane, FXMVECTOR LightPosition)",
    keywords: ["XMMatrixReflect", "XMMatrixShadow", "鏡", "反射", "影", "シャドウ", "平面"],
    oneLiner: "鏡（平面）を挟んでモデルを左右対称に反転させる行列と、床にモデルをぺたんと潰して影を作る行列を作ります。",
    formula: {
      expression: "Reflect: 平面 (Ax+By+Cz+D=0) に対して対称移動する 4×4 ハウスホルダー行列\nShadow:  光源 L から平面 P へ頂点を直線投影する 4×4 行列",
      note: "どちらも平面データ（`XMPlaneFromPointNormal` で作成）を渡すだけで、鏡に映る世界やシンプルな地面の影が実装できます。"
    },
    explanation: "`XMMatrixReflect` をモデルのワールド行列に掛けると、水面や鏡の向こう側に上下・左右反転した像を作れます。`XMMatrixShadow` は地面平面にペタンと潰したシルエットを描画する定番の影表現です。",
    params: [
      { name: "ReflectionPlane / ShadowPlane", desc: "鏡や地面を表す平面ベクトル (A, B, C, D)" },
      { name: "LightPosition", desc: "w=1 なら点光源の位置、w=0 なら平行光源（太陽）の向き" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildFlatShadowMatrix(FXMMATRIX modelWorld) {
    // y = 0 の水平な地面平面 (法線: 上向き (0,1,0))
    XMVECTOR ground = XMPlaneFromPointNormal(
        XMVectorSet(0, 0, 0, 1),
        XMVectorSet(0, 1, 0, 0)
    );
    // 太陽光の向き (w = 0 で平行光源)
    XMVECTOR sunDir = XMVectorSet(1.0f, 2.0f, -1.0f, 0.0f);
    return modelWorld * XMMatrixShadow(ground, sunDir);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildFlatShadowMatrix(FXMMATRIX modelWorld) {
    // y = 0 の水平な地面平面 (法線: 上向き (0,1,0))
    XMVECTOR ground = XMPlaneFromPointNormal(
        XMVectorSet(0, 0, 0, 1),
        XMVectorSet(0, 1, 0, 0)
    );
    // 太陽光の向き (w = 0 で平行光源)
    XMVECTOR sunDir = XMVectorSet(1.0f, 2.0f, -1.0f, 0.0f);
    return modelWorld * XMMatrixShadow(ground, sunDir);
}`
      }
    },
    tips: "`XMMatrixReflect` で反転させたモデルは頂点の表裏（カリング）も逆になるため、鏡像を描くときだけカリング設定を反転させます。",
    terms: ["行列", "法線"],
    related: [
      { id: "dxmath-plane", label: "XMPlaneFromPointNormal（平面の作成）" },
      { id: "dxmath-vector-reflect-refract", label: "XMVector3Reflect（ベクトルの反射）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 10. カメラ・投影（3D/2D）
  // =========================================================================
  {
    id: "dxmath-matrix-camera",
    group: "dxmath",
    category: "dxmath-camera",
    categoryLabel: "カメラ・投影（3D/2D）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixLookAtLH / XMMatrixPerspectiveFovLH / XMMatrixOrthographicLH（カメラ・投影）",
    signature: "XMMATRIX XMMatrixLookAtLH(FXMVECTOR Eye, FXMVECTOR Focus, FXMVECTOR Up)\nXMMATRIX XMMatrixPerspectiveFovLH(float FovAngleY, float AspectRatio, float NearZ, float FarZ)\nXMMATRIX XMMatrixOrthographicLH(float ViewWidth, float ViewHeight, float NearZ, float FarZ)",
    keywords: ["XMMatrixLookAtLH", "XMMatrixPerspectiveFovLH", "XMMatrixOrthographicLH", "カメラ", "ビュー行列", "プロジェクション", "遠近法", "視野角", "2D", "左手座標系"],
    oneLiner: "「カメラをどこに置いてどこを見るか（View）」と「遠くのものを小さく映す遠近感（Projection）」の行列を作ります。",
    formula: {
      expression: "View軸:  zAxis = normalize(Focus - Eye),  xAxis = normalize(Up × zAxis),  yAxis = zAxis × xAxis\n投影幅:  h = 1 / tan(FovY / 2),  w = h / AspectRatio,  zScale = FarZ / (FarZ - NearZ)",
      note: "カメラから目標への向きを Z 軸としてカメラ空間の3軸を組み立て、さらに `tan(視野角/2)` で割ることで奥のものほど画面中央に小さく寄る遠近法になります。"
    },
    explanation: "3Dゲームでは「世界をそのまま動かす」のではなく、カメラが原点 `(0,0,0)` に来るように世界全体を逆変換します（これが `XMMatrixLookAtLH`）。遠くの物を小さく映す 3D 遠近法が `PerspectiveFovLH`、UI や 2D ゲームのように大きさそのまま映す平行投影が `OrthographicLH` です。",
    params: [
      { name: "Eye / Focus / Up", desc: "カメラの位置 / 見つめる目標点 / カメラの上方向（通常は (0, 1, 0)）" },
      { name: "FovAngleY", desc: "縦方向の視野角（[[ラジアン]]。例: XMConvertToRadians(60.0f)）" },
      { name: "AspectRatio", desc: "画面の縦横比（幅 ÷ 高さ。例: 1280.0f / 720.0f）" },
      { name: "NearZ / FarZ", desc: "映る手前の限界と奥の限界（NearZ は必ず 0 より大きい値にする。例: 0.1f, 1000.0f）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void BuildCamera(float width, float height, XMMATRIX& outView, XMMATRIX& outProj) {
    XMVECTOR eye   = XMVectorSet(0.0f, 3.0f, -8.0f, 1.0f); // 少し上・手前から
    XMVECTOR focus = XMVectorSet(0.0f, 0.0f,  0.0f, 1.0f); // 原点を見る
    XMVECTOR up    = XMVectorSet(0.0f, 1.0f,  0.0f, 0.0f); // 上は +Y

    outView = XMMatrixLookAtLH(eye, focus, up);
    outProj = XMMatrixPerspectiveFovLH(
        XMConvertToRadians(60.0f), // 視野角 60度
        width / height,            // アスペクト比
        0.1f, 1000.0f              // 描画するZ範囲
    );
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void BuildCamera(float width, float height, XMMATRIX& outView, XMMATRIX& outProj) {
    XMVECTOR eye   = XMVectorSet(0.0f, 3.0f, -8.0f, 1.0f); // 少し上・手前から
    XMVECTOR focus = XMVectorSet(0.0f, 0.0f,  0.0f, 1.0f); // 原点を見る
    XMVECTOR up    = XMVectorSet(0.0f, 1.0f,  0.0f, 0.0f); // 上は +Y

    outView = XMMatrixLookAtLH(eye, focus, up);
    outProj = XMMatrixPerspectiveFovLH(
        XMConvertToRadians(60.0f), // 視野角 60度
        width / height,            // アスペクト比
        0.1f, 1000.0f              // 描画するZ範囲
    );
}`
      }
    },
    tips: "`NearZ` に `0.0f` を入れるとゼロ割りエラーになるため、必ず `0.1f` などの正の数を指定しましょう。",
    terms: ["左手座標系", "行列", "ラジアン", "XMVECTOR", "XMMATRIX"],
    related: [
      { id: "dxmath-matrix-lookto", label: "XMMatrixLookToLH（FPS向け・向き指定カメラ）" },
      { id: "dxmath-matrix-ortho-offcenter", label: "XMMatrixOrthographicOffCenterLH（2Dピクセル座標投影）" },
      { id: "dxmath-matrix-ops", label: "XMMatrixMultiply（WVP行列を合成する）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 11. カメラ: LookToLH（FPS・向き指定）
  // =========================================================================
  {
    id: "dxmath-matrix-lookto",
    group: "dxmath",
    category: "dxmath-camera",
    categoryLabel: "カメラ・投影（3D/2D）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixLookToLH（FPSカメラ向け・位置と向いている方向からビュー行列作成）",
    signature: "XMMATRIX XMMatrixLookToLH(FXMVECTOR EyePosition, FXMVECTOR EyeDirection, FXMVECTOR UpDirection)",
    keywords: ["XMMatrixLookToLH", "FPS", "一人称カメラ", "カメラ向き", "ビュー行列", "左手座標系"],
    oneLiner: "「どこを見ているか（注視点）」ではなく、「カメラの座標」と「向いている方向ベクトル」から直接ビュー行列を作ります。",
    formula: {
      expression: "zAxis = normalize(EyeDirection)\nxAxis = normalize(UpDirection × zAxis),  yAxis = zAxis × xAxis",
      note: "内部的には `XMMatrixLookAtLH(Eye, Eye + EyeDirection, Up)` と同じ計算を、加算の手間なく一発で行います。"
    },
    explanation: "FPS や自由飛行カメラのように「マウスの動きでカメラの前方ベクトル `forward` を回す」設計では、目標点を作るより `XMMatrixLookToLH(pos, forward, up)` を呼ぶ方が直感的です。",
    params: [
      { name: "EyePosition", desc: "カメラの現在位置" },
      { name: "EyeDirection", desc: "カメラが向いている方向ベクトル（長さ0は不可）" },
      { name: "UpDirection", desc: "カメラの上方向（通常は (0, 1, 0)）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildFpsView(const XMFLOAT3& camPos, float yawDeg, float pitchDeg) {
    XMMATRIX rot = XMMatrixRotationRollPitchYaw(
        XMConvertToRadians(pitchDeg), XMConvertToRadians(yawDeg), 0.0f);
    XMVECTOR forward = XMVector3TransformNormal(XMVectorSet(0, 0, 1, 0), rot);
    XMVECTOR up      = XMVectorSet(0, 1, 0, 0);
    return XMMatrixLookToLH(XMLoadFloat3(&camPos), forward, up);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildFpsView(const XMFLOAT3& camPos, float yawDeg, float pitchDeg) {
    XMMATRIX rot = XMMatrixRotationRollPitchYaw(
        XMConvertToRadians(pitchDeg), XMConvertToRadians(yawDeg), 0.0f);
    XMVECTOR forward = XMVector3TransformNormal(XMVectorSet(0, 0, 1, 0), rot);
    XMVECTOR up      = XMVectorSet(0, 1, 0, 0);
    return XMMatrixLookToLH(XMLoadFloat3(&camPos), forward, up);
}`
      }
    },
    tips: "上下の見上げ角度 `pitchDeg` を `-89° 〜 +89°` に制限しておくと、真上・真下を向いてカメラがひっくり返るのを防げます。",
    terms: ["左手座標系", "行列", "XMMATRIX", "XMVECTOR"],
    related: [
      { id: "dxmath-matrix-camera", label: "XMMatrixLookAtLH（注視点を指定するカメラ）" },
      { id: "dxmath-vector-transform-normal", label: "XMVector3TransformNormal（回転行列から前方向作成）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 12. 投影: 2Dピクセル座標系用の平行投影
  // =========================================================================
  {
    id: "dxmath-matrix-ortho-offcenter",
    group: "dxmath",
    category: "dxmath-camera",
    categoryLabel: "カメラ・投影（3D/2D）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixOrthographicOffCenterLH（左上原点 (0,0) の 2D / UI 用投影行列）",
    signature: "XMMATRIX XMMatrixOrthographicOffCenterLH(float ViewLeft, float ViewRight, float ViewBottom, float ViewTop, float NearZ, float FarZ)",
    keywords: ["XMMatrixOrthographicOffCenterLH", "2D", "UI", "スプライト", "平行投影", "左上原点", "ピクセル座標"],
    oneLiner: "画面左上を `(0, 0)`、右下を `(1280, 720)` のように、普段使い慣れた 2D ピクセル座標でそのまま描画できる投影行列を作ります。",
    formula: {
      expression: "x' = 2·x / (Right - Left) - (Right + Left) / (Right - Left)\ny' = 2·y / (Top - Bottom) - (Top + Bottom) / (Top - Bottom)",
      note: "`Top = 0.0f, Bottom = height` と逆に渡すことで、Y軸が「下向きプラス」の 2D ゲーム用座標に自動で変換してくれます。"
    },
    explanation: "`XMMatrixOrthographicLH` は画面中央が `(0,0)` になりますが、2Dゲームや HUD（体力ゲージ等）を作るときは画面左上が `(0,0)` の方が計算しやすいです。`OffCenterLH(0, width, height, 0, 0.0f, 1.0f)` を渡せばそのままピクセル単位で配置できます。",
    params: [
      { name: "ViewLeft, ViewRight", desc: "左端と右端の X 座標（例: 0.0f と 1280.0f）" },
      { name: "ViewBottom, ViewTop", desc: "下端と上端の Y 座標（左上原点にするなら Bottom=720.0f, Top=0.0f）" },
      { name: "NearZ, FarZ", desc: "奥行きの範囲（2D なら 0.0f, 1.0f でOK）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX Build2DProjection(float screenW, float screenH) {
    // 左上 (0,0) 〜 右下 (screenW, screenH) のピクセル座標で描ける行列
    return XMMatrixOrthographicOffCenterLH(
        0.0f, screenW,
        screenH, 0.0f, // Bottom に高さ、Top に 0 を指定
        0.0f, 1.0f
    );
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX Build2DProjection(float screenW, float screenH) {
    // 左上 (0,0) 〜 右下 (screenW, screenH) のピクセル座標で描ける行列
    return XMMatrixOrthographicOffCenterLH(
        0.0f, screenW,
        screenH, 0.0f, // Bottom に高さ、Top に 0 を指定
        0.0f, 1.0f
    );
}`
      }
    },
    tips: "2D スプライトを描くときは 3D 用カメラを掛けず、この `proj2D`（転置したもの）だけを定数バッファに渡します。",
    terms: ["行列", "XMMATRIX", "定数バッファ"],
    related: [
      { id: "dxmath-matrix-camera", label: "XMMatrixPerspectiveFovLH / OrthographicLH" },
      { id: "dx-texture-srv", label: "テクスチャ作成（2D画像の表示）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 13. クォータニオン回転 & レイ当たり判定
  // =========================================================================
  {
    id: "dxmath-quat-collision",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMQuaternionRotationAxis / XMQuaternionSlerp / TriangleTests::Intersects（回転・レイ判定）",
    signature: "XMVECTOR XMQuaternionRotationAxis(FXMVECTOR Axis, float Angle)\nXMVECTOR XMQuaternionSlerp(FXMVECTOR Q0, FXMVECTOR Q1, float t)\nbool TriangleTests::Intersects(FXMVECTOR Origin, FXMVECTOR Direction, FXMVECTOR V0, FXMVECTOR V1, FXMVECTOR V2, float& Dist)",
    keywords: ["XMQuaternionRotationAxis", "XMQuaternionSlerp", "XMMatrixRotationQuaternion", "TriangleTests", "Intersects", "当たり判定", "レイ", "クォータニオン", "回転"],
    oneLiner: "好きな軸まわりの回転と滑らかな回転補間（[[クォータニオン]]）、さらにレーザー光線（レイ）と三角形の当たり判定を行います。",
    formula: {
      expression: "クォータニオン: q = ( Axis.x·sin(θ/2), Axis.y·sin(θ/2), Axis.z·sin(θ/2), cos(θ/2) )\n球面補間 (Slerp): sin((1-t)Ω)/sinΩ · Q0 + sin(tΩ)/sinΩ · Q1",
      note: "回転軸と半分の角度 `θ/2` の sin/cos を組み合わせることで、どんな斜めの軸でも歪みなく回転させ、最短ルートで滑らかに向きを補間できます。"
    },
    explanation: "[[クォータニオン]]は XMVECTOR と同じ 4 要素データで、作ったあと `XMMatrixRotationQuaternion(q)` で[[行列]]に変換してワールド行列に組み込みます。また `#include <DirectXCollision.h>` を使うと、マウスクリックのレイ（光線）が床や壁の三角形に当たったかを判定できる `TriangleTests::Intersects` がすぐ使えます。",
    params: [
      { name: "Axis, Angle", desc: "回転の軸となるベクトル（例: Y軸なら (0,1,0)）と回転角（[[ラジアン]]）" },
      { name: "Q0, Q1, t", desc: "開始姿勢 Q0、目標姿勢 Q1、補間割合 t (0.0〜1.0)" },
      { name: "Origin, Direction", desc: "光線の出発点と向き（Direction は必ず長さ1に正規化済み）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
#include <DirectXCollision.h>
using namespace DirectX;

void QuatAndRaySample() {
    // 1. Y軸まわりに 0度 → 90度 の中間の姿勢を滑らかに作る
    XMVECTOR q0 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), 0.0f);
    XMVECTOR q1 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), XMConvertToRadians(90.0f));
    XMVECTOR qMid = XMQuaternionSlerp(q0, q1, 0.5f);
    XMMATRIX rotMat = XMMatrixRotationQuaternion(qMid);

    // 2. 光線(レイ)と三角形の当たり判定
    XMVECTOR rayOrigin = XMVectorSet(0, 5, 0, 1);
    XMVECTOR rayDir    = XMVector3Normalize(XMVectorSet(0, -1, 0, 0));
    float dist = 0.0f;
    bool hit = TriangleTests::Intersects(
        rayOrigin, rayDir,
        XMVectorSet(-2, 0,  2, 1),
        XMVectorSet( 2, 0,  2, 1),
        XMVectorSet( 0, 0, -2, 1),
        dist
    );
    (void)rotMat; (void)hit;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
#include <DirectXCollision.h>
using namespace DirectX;

void QuatAndRaySample() {
    // 1. Y軸まわりに 0度 → 90度 の中間の姿勢を滑らかに作る
    XMVECTOR q0 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), 0.0f);
    XMVECTOR q1 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), XMConvertToRadians(90.0f));
    XMVECTOR qMid = XMQuaternionSlerp(q0, q1, 0.5f);
    XMMATRIX rotMat = XMMatrixRotationQuaternion(qMid);

    // 2. 光線(レイ)と三角形の当たり判定
    XMVECTOR rayOrigin = XMVectorSet(0, 5, 0, 1);
    XMVECTOR rayDir    = XMVector3Normalize(XMVectorSet(0, -1, 0, 0));
    float dist = 0.0f;
    bool hit = TriangleTests::Intersects(
        rayOrigin, rayDir,
        XMVectorSet(-2, 0,  2, 1),
        XMVectorSet( 2, 0,  2, 1),
        XMVectorSet( 0, 0, -2, 1),
        dist
    );
    (void)rotMat; (void)hit;
}`
      }
    },
    tips: "`TriangleTests::Intersects` の `Direction` 引数は長さが 1.0 でないと判定や距離 `dist` が狂うため、必ず `XMVector3Normalize` してから渡してください。",
    terms: ["クォータニオン", "行列", "ラジアン", "単位ベクトル"],
    related: [
      { id: "dxmath-quat-ops", label: "XMQuaternionMultiply / Normalize（クォータニオン演算）" },
      { id: "dxmath-bounding-box", label: "BoundingBox / BoundingOrientedBox（箱の当たり判定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 14. クォータニオン基本演算
  // =========================================================================
  {
    id: "dxmath-quat-ops",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMQuaternionIdentity / Multiply / Normalize / Inverse（クォータニオン演算）",
    signature: "XMVECTOR XMQuaternionIdentity()\nXMVECTOR XMQuaternionMultiply(FXMVECTOR Q1, FXMVECTOR Q2)\nXMVECTOR XMQuaternionNormalize(FXMVECTOR Q)\nXMVECTOR XMQuaternionInverse(FXMVECTOR Q)",
    keywords: ["XMQuaternionIdentity", "XMQuaternionMultiply", "XMQuaternionNormalize", "XMQuaternionInverse", "クォータニオン", "回転合成", "姿勢"],
    oneLiner: "クォータニオンを「無回転で初期化」「2つの回転を合成」「誤差修正のため長さ1に正規化」「逆回転」にします。",
    formula: {
      expression: "Identity  = (0, 0, 0, 1)\nMultiply  = Q1 × Q2  (Q1 の後に Q2 の回転を適用)\nNormalize = Q / √(x² + y² + z² + w²)\nInverse   = (-x, -y, -z, w) / |Q|²  （単位クォータニオンなら共役 (-x,-y,-z,w) と同じ）",
      note: "毎フレーム回転を掛け続けると小数点誤差でクォータニオンが少しずつ伸び縮みするため、たまに `XMQuaternionNormalize` で長さを 1 に戻します。"
    },
    explanation: "キャラクターの現在の姿勢 `qCurrent` に、毎フレームの追加回転 `qDelta` を `XMQuaternionMultiply(qCurrent, qDelta)` で掛け合わせると、どんな方向を向いていても自然な回転を積み重ねられます。",
    params: [
      { name: "Q1, Q2", desc: "合成したい2つのクォータニオン（Q1 のあと Q2 が掛かる）" },
      { name: "Q", desc: "正規化・逆回転したいクォータニオン" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR AddRotationStep(FXMVECTOR currentQuat, FXMVECTOR axis, float deltaDeg) {
    XMVECTOR delta = XMQuaternionRotationAxis(axis, XMConvertToRadians(deltaDeg));
    // 現在の回転に微小回転を合成し、誤差を防ぐため正規化
    return XMQuaternionNormalize(XMQuaternionMultiply(currentQuat, delta));
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR AddRotationStep(FXMVECTOR currentQuat, FXMVECTOR axis, float deltaDeg) {
    XMVECTOR delta = XMQuaternionRotationAxis(axis, XMConvertToRadians(deltaDeg));
    // 現在の回転に微小回転を合成し、誤差を防ぐため正規化
    return XMQuaternionNormalize(XMQuaternionMultiply(currentQuat, delta));
}`
      }
    },
    tips: "`XMVectorZero()` ではなく `XMQuaternionIdentity()` (0, 0, 0, 1) で初期化してください（w=0 だと無回転になりません）。",
    terms: ["クォータニオン", "XMVECTOR", "ラジアン"],
    related: [
      { id: "dxmath-quat-collision", label: "XMQuaternionRotationAxis / Slerp" },
      { id: "dxmath-vector-rotate-quat", label: "XMVector3Rotate（クォータニオンでベクトル回転）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 15. クォータニオンとオイラー角・行列の相互変換
  // =========================================================================
  {
    id: "dxmath-quat-rpy-mat",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMQuaternionRotationRollPitchYaw / XMQuaternionRotationMatrix（変換）",
    signature: "XMVECTOR XMQuaternionRotationRollPitchYaw(float Pitch, float Yaw, float Roll)\nXMVECTOR XMQuaternionRotationMatrix(FXMMATRIX M)",
    keywords: ["XMQuaternionRotationRollPitchYaw", "XMQuaternionRotationMatrix", "XMMatrixRotationQuaternion", "オイラー角", "クォータニオン", "変換"],
    oneLiner: "X/Y/Z の回転角（オイラー角）や回転[[行列]]を[[クォータニオン]]へ変換し、滑らかな補間 `Slerp` に使えるようにします。",
    formula: {
      expression: "RollPitchYaw(p, y, r) → q_z(r) × q_x(p) × q_y(y)\nMatrix → 4×4 回転行列の対角成分から 4 要素 (x, y, z, w) を復元",
      note: "「普段は角度（度）で指定したいが、回転アニメーションだけ `XMQuaternionSlerp` で滑らかに繋ぎたい」というときに便利です。"
    },
    explanation: "`XMMatrixLookAtLH` で作ったカメラの回転成分や、度数で設定した向きをクォータニオンへ変換してから `XMQuaternionSlerp` に渡すことができます。",
    params: [
      { name: "Pitch, Yaw, Roll", desc: "X軸・Y軸・Z軸の回転角（ラジアン）" },
      { name: "M", desc: "回転成分を含む 4×4 行列（拡大率1の純粋な回転行列が望ましい）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BlendTwoAngles(XMFLOAT3 degA, XMFLOAT3 degB, float t) {
    XMVECTOR qa = XMQuaternionRotationRollPitchYaw(
        XMConvertToRadians(degA.x), XMConvertToRadians(degA.y), XMConvertToRadians(degA.z));
    XMVECTOR qb = XMQuaternionRotationRollPitchYaw(
        XMConvertToRadians(degB.x), XMConvertToRadians(degB.y), XMConvertToRadians(degB.z));

    XMVECTOR qMid = XMQuaternionSlerp(qa, qb, t);
    return XMMatrixRotationQuaternion(qMid);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BlendTwoAngles(XMFLOAT3 degA, XMFLOAT3 degB, float t) {
    XMVECTOR qa = XMQuaternionRotationRollPitchYaw(
        XMConvertToRadians(degA.x), XMConvertToRadians(degA.y), XMConvertToRadians(degA.z));
    XMVECTOR qb = XMQuaternionRotationRollPitchYaw(
        XMConvertToRadians(degB.x), XMConvertToRadians(degB.y), XMConvertToRadians(degB.z));

    XMVECTOR qMid = XMQuaternionSlerp(qa, qb, t);
    return XMMatrixRotationQuaternion(qMid);
}`
      }
    },
    tips: "2つの角度を普通に `Lerp` すると 350° → 10° が逆回りしてしまう問題がありますが、クォータニオンに変換してから `Slerp` すれば常に最短方向へ綺麗に回ります。",
    terms: ["クォータニオン", "行列", "ラジアン"],
    related: [
      { id: "dxmath-quat-collision", label: "XMQuaternionSlerp（最短回転補間）" },
      { id: "dxmath-matrix-rot", label: "XMMatrixRotationRollPitchYaw" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 16. 平面（Plane）関数
  // =========================================================================
  {
    id: "dxmath-plane",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMPlaneFromPointNormal / XMPlaneDotCoord / XMPlaneIntersectLine（平面と表裏・交点）",
    signature: "XMVECTOR XMPlaneFromPointNormal(FXMVECTOR Point, FXMVECTOR Normal)\nXMVECTOR XMPlaneDotCoord(FXMVECTOR P, FXMVECTOR V)\nXMVECTOR XMPlaneIntersectLine(FXMVECTOR P, FXMVECTOR LinePoint1, FXMVECTOR LinePoint2)",
    keywords: ["XMPlaneFromPointNormal", "XMPlaneFromPoints", "XMPlaneDotCoord", "XMPlaneIntersectLine", "平面", "表裏判定", "地面", "交点"],
    oneLiner: "無限に広がる「平面（床や壁）」のデータを作り、点が平面の表と裏どちら側にあるか・線との交点はどこかを計算します。",
    formula: {
      expression: "平面方程式:  Ax + By + Cz + D = 0   (N = (A, B, C) は法線, D = -(N · Point))\n点との距離:  dist = Ax + By + Cz + D = XMPlaneDotCoord(Plane, Point)",
      note: "`XMPlaneDotCoord` の結果がプラスなら法線が向いている「表側」、マイナスなら「裏側」、0 なら平面の上にあります。"
    },
    explanation: "カメラの視界（視錐台）の境界や、壁すり抜け判定、地面クリックの交点計算に使います。3つの点から平面を作る `XMPlaneFromPoints(p0, p1, p2)` もあります。",
    params: [
      { name: "Point / Normal", desc: "平面上の1点と、面の向きを表す[[法線]]ベクトル" },
      { name: "P / V", desc: "平面 (A, B, C, D) と調べたい 3D 座標点 V" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void PlaneCheckSample() {
    // 原点を通り上向き(0,1,0)の床平面を作る
    XMVECTOR floorPlane = XMPlaneFromPointNormal(
        XMVectorSet(0, 0, 0, 1),
        XMVectorSet(0, 1, 0, 0)
    );

    // 点(0, 2, 0)が床より上(+側)か下(-側)か調べる
    float signedDist = XMVectorGetX(XMPlaneDotCoord(floorPlane, XMVectorSet(0, 2, 0, 1)));
    // 上空 (1,5,0) から地下 (1,-5,0) への線と床の交点を求める
    XMVECTOR hitPos = XMPlaneIntersectLine(floorPlane, XMVectorSet(1, 5, 0, 1), XMVectorSet(1, -5, 0, 1));
    (void)signedDist; (void)hitPos;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void PlaneCheckSample() {
    // 原点を通り上向き(0,1,0)の床平面を作る
    XMVECTOR floorPlane = XMPlaneFromPointNormal(
        XMVectorSet(0, 0, 0, 1),
        XMVectorSet(0, 1, 0, 0)
    );

    // 点(0, 2, 0)が床より上(+側)か下(-側)か調べる
    float signedDist = XMVectorGetX(XMPlaneDotCoord(floorPlane, XMVectorSet(0, 2, 0, 1)));
    // 上空 (1,5,0) から地下 (1,-5,0) への線と床の交点を求める
    XMVECTOR hitPos = XMPlaneIntersectLine(floorPlane, XMVectorSet(1, 5, 0, 1), XMVectorSet(1, -5, 0, 1));
    (void)signedDist; (void)hitPos;
}`
      }
    },
    tips: "線と平面が完全に平行なとき、`XMPlaneIntersectLine` は `NaN`（交点なし）を返すため、`XMVectorIsNaN` で確認すると安心です。",
    terms: ["法線", "XMVECTOR", "内積"],
    related: [
      { id: "dxmath-matrix-shadow-reflect", label: "XMMatrixShadow / Reflect（平面影・鏡面）" },
      { id: "dxmath-vector-distance-line", label: "XMVector3LinePointDistance（線と点の距離）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 17. バウンディングボックス（AABB / OBB）
  // =========================================================================
  {
    id: "dxmath-bounding-box",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "BoundingBox / BoundingOrientedBox（箱同士・回転する箱の当たり判定）",
    signature: "bool BoundingBox::Intersects(const BoundingBox& box) const\nbool BoundingOrientedBox::Intersects(const BoundingOrientedBox& box) const",
    keywords: ["BoundingBox", "BoundingOrientedBox", "AABB", "OBB", "箱", "当たり判定", "直方体", "衝突", "DirectXCollision"],
    oneLiner: "建物やキャラクターを「四角い箱」で囲み、箱同士や光線（レイ）との当たり判定を1行で行います（`DirectXCollision.h`）。",
    formula: {
      expression: "AABB重なり条件（全軸で成立）:\n  |A.Center.x - B.Center.x| <= (A.Extents.x + B.Extents.x)\n  |A.Center.y - B.Center.y| <= (A.Extents.y + B.Extents.y)\n  |A.Center.z - B.Center.z| <= (A.Extents.z + B.Extents.z)",
      note: "`Extents` は箱全体の長さではなく「中心から端までの半径（幅の半分）」を指定する点に注意してください。"
    },
    explanation: "[[AABB]]（`BoundingBox`）は回転しない軸平行の箱で計算が超高速です。車や剣のようにモデルと一緒に回転する箱には [[OBB]]（`BoundingOrientedBox`）を使います。どちらも `Intersects` 関数で球・箱・レイ・三角形などあらゆる組み合わせを判定できます。",
    params: [
      { name: "Center", desc: "箱の中心座標 (XMFLOAT3)" },
      { name: "Extents", desc: "中心から各面までの半サイズ (幅/2, 高さ/2, 奥行/2)" },
      { name: "Orientation", desc: "BoundingOrientedBox の回転（[[クォータニオン]] XMFLOAT4）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXCollision.h>
using namespace DirectX;

bool CheckBoxCollision() {
    // 中心(0,1,0)、幅2m×高さ2m×奥行2m の箱（半サイズ Extents は 1,1,1）
    BoundingBox playerBox(XMFLOAT3(0, 1, 0), XMFLOAT3(1.0f, 1.0f, 1.0f));
    BoundingBox wallBox(XMFLOAT3(1.5f, 1, 0), XMFLOAT3(1.0f, 2.0f, 3.0f));

    return playerBox.Intersects(wallBox); // true（重なっている）
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXCollision.h>
using namespace DirectX;

bool CheckBoxCollision() {
    // 中心(0,1,0)、幅2m×高さ2m×奥行2m の箱（半サイズ Extents は 1,1,1）
    BoundingBox playerBox(XMFLOAT3(0, 1, 0), XMFLOAT3(1.0f, 1.0f, 1.0f));
    BoundingBox wallBox(XMFLOAT3(1.5f, 1, 0), XMFLOAT3(1.0f, 2.0f, 3.0f));

    return playerBox.Intersects(wallBox); // true（重なっている）
}`
      }
    },
    tips: "箱の大きさ `Extents` は「全幅の半分」です。幅 2m の箱を作りたいときに `2.0f` を渡すと 4m の箱になってしまうのが定番のミスです。",
    terms: ["AABB", "OBB", "XMFLOAT3", "クォータニオン"],
    related: [
      { id: "dxmath-bounding-sphere", label: "BoundingSphere / BoundingFrustum（球・カメラ視界判定）" },
      { id: "dxmath-quat-collision", label: "TriangleTests::Intersects（レイと三角形）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 18. バウンディングスフィア & 視錐台カリング
  // =========================================================================
  {
    id: "dxmath-bounding-sphere",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "BoundingSphere / BoundingFrustum（球の衝突・カメラ視界内カリング）",
    signature: "bool BoundingSphere::Intersects(const BoundingSphere& sh) const\nbool BoundingFrustum::Intersects(const BoundingBox& box) const",
    keywords: ["BoundingSphere", "BoundingFrustum", "球", "当たり判定", "カリング", "カメラ視界", "DirectXCollision", "高速化"],
    oneLiner: "球体同士の当たり判定（`BoundingSphere`）と、「この敵・木はカメラに映っているか？」を判定する視界チェック（`BoundingFrustum`）を行います。",
    formula: {
      expression: "球同士の衝突:  |C1 - C2|² <= (R1 + R2)²\n視錐台(Frustum): 投影行列から上下左右前後6枚の平面を作り、箱が内側にあるか判定",
      note: "ステージに 1,000 個オブジェクトがあっても、`BoundingFrustum::Intersects` が `false` なら描画処理をスキップでき、ゲームが劇的に軽くなります。"
    },
    explanation: "`BoundingSphere` は中心と半径だけで作れ、キャラクターや弾の当たり判定に最適です。`BoundingFrustum` は `XMMatrixPerspectiveFovLH` で作った投影行列を渡すだけでカメラの四角錐台（視界）を構築できます。",
    params: [
      { name: "Center, Radius", desc: "球の中心座標と半径" },
      { name: "Projection", desc: "BoundingFrustum::CreateFromMatrix に渡す投影行列" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXCollision.h>
using namespace DirectX;

bool IsVisibleInCamera(FXMMATRIX proj, FXMMATRIX view, const BoundingSphere& enemySphere) {
    BoundingFrustum frustum;
    BoundingFrustum::CreateFromMatrix(frustum, proj);

    // カメラ空間の視錐台をワールド空間へ変換してから判定
    XMMATRIX invView = XMMatrixInverse(nullptr, view);
    BoundingFrustum worldFrustum;
    frustum.Transform(worldFrustum, invView);

    return worldFrustum.Intersects(enemySphere);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXCollision.h>
using namespace DirectX;

bool IsVisibleInCamera(FXMMATRIX proj, FXMMATRIX view, const BoundingSphere& enemySphere) {
    BoundingFrustum frustum;
    BoundingFrustum::CreateFromMatrix(frustum, proj);

    // カメラ空間の視錐台をワールド空間へ変換してから判定
    XMMATRIX invView = XMMatrixInverse(nullptr, view);
    BoundingFrustum worldFrustum;
    frustum.Transform(worldFrustum, invView);

    return worldFrustum.Intersects(enemySphere);
}`
      }
    },
    tips: "`BoundingSphere` は箱やレイとも `Intersects` できるため、まずは大まかに球で判定し、当たったときだけ細かい箱（[[OBB]]）で判定する2段階方式がよく使われます。",
    terms: ["OBB", "行列", "XMMATRIX"],
    related: [
      { id: "dxmath-bounding-box", label: "BoundingBox / BoundingOrientedBox（箱の判定）" },
      { id: "dxmath-vector-length-sq", label: "XMVector3LengthSq（手計算での球判定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 19. カラー計算関数
  // =========================================================================
  {
    id: "dxmath-color-ops",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・平面・当たり判定・色",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMColorRGBToHSV / HSVToRGB / Modulate / AdjustContrast（色操作）",
    signature: "XMVECTOR XMColorRGBToHSV(FXMVECTOR rgb)\nXMVECTOR XMColorHSVToRGB(FXMVECTOR hsv)\nXMVECTOR XMColorModulate(FXMVECTOR C1, FXMVECTOR C2)",
    keywords: ["XMColorRGBToHSV", "XMColorHSVToRGB", "XMColorModulate", "XMColorAdjustContrast", "色", "RGB", "HSV", "カラー", "虹色"],
    oneLiner: "RGB と HSV（色相・彩度・明度）の変換や、2つの色の掛け合わせ（乗算ブレンド）・コントラスト調整を行います。",
    formula: {
      expression: "Modulate:  (R1×R2, G1×G2, B1×B2, A1×A2)\nHSV→RGB:   色相 H (0〜1) を変化させると RGB が滑らかに虹色循環する",
      note: "「無敵状態のキャラを虹色に光らせたい」ときは RGB を直接いじるより、HSV の H（色相）だけ 0→1 へ回して `HSVToRGB` で戻すのが一番綺麗です。"
    },
    explanation: "DirectXMath では色 `(R, G, B, A)` もすべて 0.0f〜1.0f の `XMVECTOR` として扱います。赤いライトを白い壁に当てたときの色計算は `XMColorModulate(lightColor, wallColor)` で一発計算できます。",
    params: [
      { name: "rgb / hsv", desc: "0.0f〜1.0f の 4要素色ベクトル（w はアルファ不透明度）" },
      { name: "C1, C2", desc: "掛け合わせたい 2 つの色ベクトル" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT4 MakeRainbowColor(float hue0to1) {
    // H=色相(0〜1), S=鮮やかさ(1.0), V=明るさ(1.0), A=1.0
    XMVECTOR hsv = XMVectorSet(hue0to1, 1.0f, 1.0f, 1.0f);
    XMVECTOR rgb = XMColorHSVToRGB(hsv);

    XMFLOAT4 out;
    XMStoreFloat4(&out, rgb);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT4 MakeRainbowColor(float hue0to1) {
    // H=色相(0〜1), S=鮮やかさ(1.0), V=明るさ(1.0), A=1.0
    XMVECTOR hsv = XMVectorSet(hue0to1, 1.0f, 1.0f, 1.0f);
    XMVECTOR rgb = XMColorHSVToRGB(hsv);

    XMFLOAT4 out;
    XMStoreFloat4(&out, rgb);
    return out;
}`
      }
    },
    tips: "DirectXMath の `XMColorHSVToRGB` では、角度の 0〜360° ではなく `0.0f 〜 1.0f` で色相 H を指定します。",
    terms: ["XMVECTOR"],
    related: [
      { id: "dxmath-vector-lerp", label: "XMVectorLerp（2つの色を滑らかに混ぜる）" },
      { id: "dx-clear-present", label: "ClearRenderTargetView（画面背景色の設定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  }
]);

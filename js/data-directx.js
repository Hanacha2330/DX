// DirectX 11 / 12 基礎関数辞典（初期化・バッファ・シェーダー・テクスチャ・描画設定: 12項目）
// Classic script (file:// 対応・ES Modules 非使用)
window.DX_DATA = window.DX_DATA || {};
window.DX_DATA.functions = window.DX_DATA.functions || [];

Array.prototype.push.apply(window.DX_DATA.functions, [
  // =========================================================================
  // 1. DirectX 基礎: デバイス & スワップチェーン作成
  // =========================================================================
  {
    id: "dx-init-device",
    group: "directx",
    category: "dx-init",
    categoryLabel: "DirectX 基礎（初期化・画面表示）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "デバイス & スワップチェーン作成（DirectX を起動する最初の準備）",
    signature: "HRESULT D3D11CreateDeviceAndSwapChain(...)\nHRESULT D3D12CreateDevice(IUnknown* pAdapter, D3D_FEATURE_LEVEL MinFeatureLevel, REFIID riid, void** ppDevice)",
    keywords: ["D3D11CreateDeviceAndSwapChain", "D3D12CreateDevice", "CreateSwapChainForHwnd", "初期化", "デバイス", "スワップチェーン", "起動", "ComPtr"],
    oneLiner: "GPU を操作する司令塔（デバイス）と、ウィンドウに絵を映す仕組み（[[スワップチェーン]]）を作ります。",
    formula: {
      expression: "Device (GPUの窓口) + SwapChain (裏画面・表画面のペア)  ──▶  ウィンドウへ絵が出せる状態",
      note: "DX11 は 1 つの関数でまとめて作れ、DX12 はデバイス・コマンドキュー・スワップチェーンを順番に作ります。"
    },
    explanation: "DirectX で画面に何かを描く前に、一番最初に1回だけ呼ぶ初期化処理です。[[COM]] オブジェクトの後片付け漏れを防ぐため、`Microsoft::WRL::ComPtr` に結果を受け取るのが安全です。",
    params: [
      { name: "hwnd", desc: "絵を描きたい Windows ウィンドウのハンドル（HWND）" },
      { name: "BufferCount", desc: "スワップチェーンが持つ裏表画面の枚数（通常 2 枚）" },
      { name: "ppDevice / ppSwapChain", desc: "作られたオブジェクトを受け取る [[ComPtr]] のアドレス" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <d3d11.h>
#include <wrl/client.h>
using Microsoft::WRL::ComPtr;

ComPtr<ID3D11Device> device;
ComPtr<ID3D11DeviceContext> context;
ComPtr<IDXGISwapChain> swapChain;

DXGI_SWAP_CHAIN_DESC scd = {};
scd.BufferCount = 2;
scd.BufferDesc.Width  = 1280;
scd.BufferDesc.Height = 720;
scd.BufferDesc.Format = DXGI_FORMAT_R8G8B8A8_UNORM;
scd.BufferUsage  = DXGI_USAGE_RENDER_TARGET_OUTPUT;
scd.OutputWindow = hwnd;
scd.SampleDesc.Count = 1;
scd.Windowed = TRUE;

HRESULT hr = D3D11CreateDeviceAndSwapChain(
    nullptr, D3D_DRIVER_TYPE_HARDWARE, nullptr, 0,
    nullptr, 0, D3D11_SDK_VERSION,
    &scd, &swapChain, &device, nullptr, &context);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <d3d12.h>
#include <dxgi1_6.h>
#include <wrl/client.h>
using Microsoft::WRL::ComPtr;

ComPtr<IDXGIFactory6> factory;
ComPtr<ID3D12Device> device;
ComPtr<ID3D12CommandQueue> queue;
ComPtr<IDXGISwapChain3> swapChain;

CreateDXGIFactory1(IID_PPV_ARGS(&factory));
D3D12CreateDevice(nullptr, D3D_FEATURE_LEVEL_11_0, IID_PPV_ARGS(&device));

D3D12_COMMAND_QUEUE_DESC qd = {};
device->CreateCommandQueue(&qd, IID_PPV_ARGS(&queue));

DXGI_SWAP_CHAIN_DESC1 scd = {};
scd.Width = 1280; scd.Height = 720;
scd.Format = DXGI_FORMAT_R8G8B8A8_UNORM;
scd.SampleDesc.Count = 1;
scd.BufferUsage = DXGI_USAGE_RENDER_TARGET_OUTPUT;
scd.BufferCount = 2;
scd.SwapEffect = DXGI_SWAP_EFFECT_FLIP_DISCARD;

ComPtr<IDXGISwapChain1> sc1;
factory->CreateSwapChainForHwnd(queue.Get(), hwnd, &scd, nullptr, nullptr, &sc1);
sc1.As(&swapChain);`
      }
    },
    tips: "構造体（`DXGI_SWAP_CHAIN_DESC` など）を作るときは必ず `= {};` でゼロ初期化してください。未初期化のゴミ値が入っているとエラーになります。",
    terms: ["スワップチェーン", "COM", "ComPtr"],
    related: [
      { id: "dx-clear-present", label: "ClearRenderTargetView / Present（画面クリアと表示）" },
      { id: "dx-viewport", label: "RSSetViewports（描画範囲の設定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/direct3d11/overviews-direct3d-11-devices-initialize"
  },

  // =========================================================================
  // 2. DirectX 基礎: 画面クリア & 表示
  // =========================================================================
  {
    id: "dx-clear-present",
    group: "directx",
    category: "dx-init",
    categoryLabel: "DirectX 基礎（初期化・画面表示）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "ClearRenderTargetView / Present（画面を色で塗りつぶして表示する）",
    signature: "void ClearRenderTargetView(RTV, const FLOAT ColorRGBA[4])\nHRESULT IDXGISwapChain::Present(UINT SyncInterval, UINT Flags)",
    keywords: ["ClearRenderTargetView", "Present", "画面クリア", "塗りつぶし", "背景色", "表示", "フレームループ", "描画"],
    oneLiner: "毎フレーム最初に指定の色（RGBA）で裏画面をリセットし、描き終わったら `Present` でウィンドウへ表示します。",
    formula: {
      expression: "ColorRGBA = { Red (0〜1), Green (0〜1), Blue (0〜1), Alpha (0〜1) }\n例: 濃い青 = { 0.1f, 0.2f, 0.4f, 1.0f }",
      note: "色は 0〜255 ではなく、0.0f〜1.0f の小数で指定します（例：128 なら `128.0f / 255.0f`）。"
    },
    explanation: "ゲームのメインループは毎秒 60 回以上「①画面を単色で消す（Clear）→ ②キャラを描く（Draw）→ ③表画面に出す（Present）」を繰り返します。クリアを忘れると前のフレームの絵が残って残像だらけになります。",
    params: [
      { name: "ColorRGBA[4]", desc: "赤・緑・青・不透明度の4つの float 配列（0.0f〜1.0f）" },
      { name: "SyncInterval", desc: "1 にすると垂直同期（60Hz などモニターと同期）、0 なら待機なし" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `// 1. 紺色で裏画面をクリア
const float clearColor[4] = { 0.1f, 0.2f, 0.4f, 1.0f };
context->OMSetRenderTargets(1, rtv.GetAddressOf(), nullptr);
context->ClearRenderTargetView(rtv.Get(), clearColor);

// 2. （ここに Draw などの描画処理を書く）

// 3. 裏画面を表に切り替えて表示（垂直同期あり）
swapChain->Present(1, 0);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `const float clearColor[4] = { 0.1f, 0.2f, 0.4f, 1.0f };
// バックバッファを描画状態へ変更してクリア
D3D12_RESOURCE_BARRIER b = {}; // PRESENT -> RENDER_TARGET
// ... cmdList->ResourceBarrier(1, &b);
cmdList->OMSetRenderTargets(1, &rtvHandle, FALSE, nullptr);
cmdList->ClearRenderTargetView(rtvHandle, clearColor, 0, nullptr);
// ... 描画後に RENDER_TARGET -> PRESENT へ戻して Close() & ExecuteCommandLists()
swapChain->Present(1, 0);`
      }
    },
    tips: "最初の画面確認では、まずこの「好きな色で塗りつぶして表示する」ところまで動けば DirectX の初期化は成功です！",
    terms: ["スワップチェーン"],
    related: [
      { id: "dx-init-device", label: "デバイス & スワップチェーン作成" },
      { id: "dx-depth-stencil", label: "ClearDepthStencilView（奥行きバッファのクリア）" },
      { id: "dx-draw", label: "Draw / DrawIndexed（図形を描画する）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/dxgi/nf-dxgi-idxgiswapchain-present"
  },

  // =========================================================================
  // 3. DirectX 基礎: バッファ作成
  // =========================================================================
  {
    id: "dx-create-buffer",
    group: "directx",
    category: "dx-buffer-shader",
    categoryLabel: "DirectX 基礎（バッファ・シェーダー・描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateBuffer / CreateCommittedResource（頂点・インデックス・定数バッファを作る）",
    signature: "HRESULT ID3D11Device::CreateBuffer(const D3D11_BUFFER_DESC*, const D3D11_SUBRESOURCE_DATA*, ID3D11Buffer**)\nHRESULT ID3D12Device::CreateCommittedResource(...)",
    keywords: ["CreateBuffer", "CreateCommittedResource", "頂点バッファ", "定数バッファ", "インデックスバッファ", "VRAM", "バッファ"],
    oneLiner: "ポリゴンの座標配列（[[頂点バッファ]]）や、変換行列（[[定数バッファ]]）を GPU の [[VRAM]] に確保する関数です。",
    formula: {
      expression: "必要なメモリ容量 (ByteWidth) = 1要素のサイズ(sizeof) × 個数\n※ 定数バッファのサイズは DX11: 16の倍数 / DX12: 256の倍数 に切り上げ必須",
      note: "切り上げ計算式: `(sizeof(Data) + 255) & ~255`（DX12の場合）または `(sizeof(Data) + 15) & ~15`（DX11の場合）"
    },
    explanation: "C++ の配列は CPU 側のメモリにありますが、GPU が高速に描画するには GPU 側（[[VRAM]]）にバッファを作ってデータをコピーしておく必要があります。",
    params: [
      { name: "ByteWidth / Width", desc: "確保するメモリの合計バイト数" },
      { name: "pInitialData", desc: "最初から入れたい頂点配列などのアドレス（後から書き込むなら nullptr）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `struct Vertex { float x, y, z; };
Vertex tri[3] = { {0, 0.5f, 0}, {0.5f, -0.5f, 0}, {-0.5f, -0.5f, 0} };

D3D11_BUFFER_DESC bd = {};
bd.ByteWidth = sizeof(tri);
bd.Usage     = D3D11_USAGE_DEFAULT;
bd.BindFlags = D3D11_BIND_VERTEX_BUFFER;

D3D11_SUBRESOURCE_DATA initData = { tri, 0, 0 };
ComPtr<ID3D11Buffer> vertexBuffer;
device->CreateBuffer(&bd, &initData, &vertexBuffer);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `D3D12_HEAP_PROPERTIES hp = {};
hp.Type = D3D12_HEAP_TYPE_UPLOAD; // CPUから書き込みやすいヒープ

D3D12_RESOURCE_DESC rd = {};
rd.Dimension = D3D12_RESOURCE_DIMENSION_BUFFER;
rd.Width = sizeof(tri);
rd.Height = 1; rd.DepthOrArraySize = 1; rd.MipLevels = 1;
rd.SampleDesc.Count = 1;
rd.Layout = D3D12_TEXTURE_LAYOUT_ROW_MAJOR;

ComPtr<ID3D12Resource> vertexBuffer;
device->CreateCommittedResource(
    &hp, D3D12_HEAP_FLAG_NONE, &rd,
    D3D12_RESOURCE_STATE_GENERIC_READ, nullptr, IID_PPV_ARGS(&vertexBuffer));`
      }
    },
    tips: "定数バッファを作る際、サイズを 16バイト（DX12は256バイト）の倍数に揃えておかないと `E_INVALIDARG` で作成に失敗します。",
    terms: ["頂点バッファ", "インデックスバッファ", "定数バッファ", "VRAM"],
    related: [
      { id: "dx-update-cbuffer", label: "UpdateSubresource / Map（バッファへの書き込み）" },
      { id: "dx-draw", label: "Draw / DrawIndexed（作ったバッファを描画）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11device-createbuffer"
  },

  // =========================================================================
  // 4. DirectX 基礎: HLSL シェーダーのコンパイル
  // =========================================================================
  {
    id: "dx-compile-shader",
    group: "directx",
    category: "dx-buffer-shader",
    categoryLabel: "DirectX 基礎（バッファ・シェーダー・描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "D3DCompileFromFile（HLSL シェーダーファイルを読み込んでコンパイル）",
    signature: "HRESULT D3DCompileFromFile(LPCWSTR pFileName, ..., LPCSTR pEntrypoint, LPCSTR pTarget, ..., ID3DBlob** ppCode, ID3DBlob** ppErrorMsgs)",
    keywords: ["D3DCompileFromFile", "HLSL", "シェーダー", "コンパイル", "VertexShader", "PixelShader", "vs_5_0", "ps_5_0"],
    oneLiner: "`.hlsl` ファイルに書いた頂点・ピクセルシェーダーを、GPU が実行できるバイナリデータへ変換します。",
    formula: {
      expression: "Shader.hlsl (テキスト)  ──(D3DCompileFromFile)──▶  ID3DBlob (コンパイル済みバイトコード)",
      note: "`pEntrypoint` に HLSL 側の関数名（例: `\"VSMain\"`）、`pTarget` に種類とバージョン（例: `\"vs_5_0\"` / `\"ps_5_0\"`）を指定します。"
    },
    explanation: "[[HLSL]] ファイルはただのテキストファイルなので、そのままでは GPU が読めません。`D3DCompileFromFile` でバイナリ（`ID3DBlob`）に変換し、DX11 なら `CreateVertexShader` へ、DX12 なら PSO の `VS` / `PS` へ渡します（`#include <d3dcompiler.h>` と `d3dcompiler.lib` が必要です）。",
    params: [
      { name: "pFileName", desc: "読み込む .hlsl ファイルパス（ワイド文字列 L\"Shader.hlsl\"）" },
      { name: "pEntrypoint", desc: "最初に実行する関数名（例: \"VSMain\", \"PSMain\"）" },
      { name: "pTarget", desc: "シェーダーの種類（\"vs_5_0\" 頂点 / \"ps_5_0\" ピクセル）" },
      { name: "ppCode / ppErrorMsgs", desc: "成功時のバイトコードと、失敗時のエラー文章を受け取る変数" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <d3dcompiler.h>
#pragma comment(lib, "d3dcompiler.lib")

ComPtr<ID3DBlob> vsBlob, errBlob;
HRESULT hr = D3DCompileFromFile(
    L"BasicShader.hlsl", nullptr, D3D_COMPILE_STANDARD_FILE_INCLUDE,
    "VSMain", "vs_5_0", D3DCOMPILE_DEBUG, 0, &vsBlob, &errBlob);

if (FAILED(hr) && errBlob) {
    OutputDebugStringA((const char*)errBlob->GetBufferPointer());
}
ComPtr<ID3D11VertexShader> vs;
device->CreateVertexShader(vsBlob->GetBufferPointer(), vsBlob->GetBufferSize(), nullptr, &vs);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <d3dcompiler.h>
#pragma comment(lib, "d3dcompiler.lib")

ComPtr<ID3DBlob> vsBlob, psBlob, errBlob;
D3DCompileFromFile(L"BasicShader.hlsl", nullptr, D3D_COMPILE_STANDARD_FILE_INCLUDE,
    "VSMain", "vs_5_0", D3DCOMPILE_DEBUG, 0, &vsBlob, &errBlob);
D3DCompileFromFile(L"BasicShader.hlsl", nullptr, D3D_COMPILE_STANDARD_FILE_INCLUDE,
    "PSMain", "ps_5_0", D3DCOMPILE_DEBUG, 0, &psBlob, &errBlob);

// DX12 ではこの vsBlob / psBlob を D3D12_GRAPHICS_PIPELINE_STATE_DESC へ設定する`
      }
    },
    tips: "実行ファイル（.exe）から見た `.hlsl` の相対パスがズレて読み込みに失敗することがよくあります。失敗時は `hr` や Visual Studio の作業ディレクトリを確認しましょう。",
    terms: ["HLSL", "ComPtr"],
    related: [
      { id: "dx-input-layout", label: "CreateInputLayout（頂点データの並び順を伝える）" },
      { id: "dx-draw", label: "Draw / DrawIndexed（シェーダーを使って描画）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3dcompiler/nf-d3dcompiler-d3dcompilefromfile"
  },

  // =========================================================================
  // 5. DirectX 基礎: 入力レイアウト
  // =========================================================================
  {
    id: "dx-input-layout",
    group: "directx",
    category: "dx-buffer-shader",
    categoryLabel: "DirectX 基礎（バッファ・シェーダー・描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateInputLayout / D3D12_INPUT_LAYOUT_DESC（C++頂点構造体とHLSLを結びつける）",
    signature: "HRESULT ID3D11Device::CreateInputLayout(const D3D11_INPUT_ELEMENT_DESC* pDescs, UINT NumElements, const void* pShaderBytecode, SIZE_T BytecodeLength, ID3D11InputLayout** ppLayout)",
    keywords: ["CreateInputLayout", "D3D11_INPUT_ELEMENT_DESC", "D3D12_INPUT_LAYOUT_DESC", "入力レイアウト", "セマンティクス", "POSITION", "TEXCOORD", "頂点構造体"],
    oneLiner: "C++ の `struct Vertex` の先頭から何バイト目が「座標 (POSITION)」で何バイト目が「UV (TEXCOORD)」かをシェーダーに教えます。",
    formula: {
      expression: "struct Vertex { XMFLOAT3 pos; XMFLOAT2 uv; };\n  [0〜11B]  \"POSITION\" (DXGI_FORMAT_R32G32B32_FLOAT)\n  [12〜19B] \"TEXCOORD\" (DXGI_FORMAT_R32G32_FLOAT, D3D11_APPEND_ALIGNED_ELEMENT)",
      note: "C++ 側の並び順・型サイズと HLSL の入力構造体（`float3 pos : POSITION; float2 uv : TEXCOORD;`）をぴったり一致させる必要があります。"
    },
    explanation: "GPU から見ると[[頂点バッファ]]はただのバイトの塊です。「最初の 12 バイトが POSITION、次の 8 バイトが TEXCOORD」という目印（入力レイアウト）を作って登録することで、頂点シェーダーが正しく数値を受け取れるようになります。",
    params: [
      { name: "SemanticName", desc: "HLSL 側のセマンティクス名（\"POSITION\", \"NORMAL\", \"COLOR\", \"TEXCOORD\" など）" },
      { name: "Format", desc: "要素の型サイズ（float3 なら R32G32B32_FLOAT、float2 なら R32G32_FLOAT）" },
      { name: "AlignedByteOffset", desc: "先頭からのバイト位置（D3D11/12_APPEND_ALIGNED_ELEMENT で自動計算可）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `D3D11_INPUT_ELEMENT_DESC layout[] = {
    { "POSITION", 0, DXGI_FORMAT_R32G32B32_FLOAT, 0, 0, D3D11_INPUT_PER_VERTEX_DATA, 0 },
    { "TEXCOORD", 0, DXGI_FORMAT_R32G32_FLOAT,    0, D3D11_APPEND_ALIGNED_ELEMENT, D3D11_INPUT_PER_VERTEX_DATA, 0 },
};

ComPtr<ID3D11InputLayout> inputLayout;
device->CreateInputLayout(layout, 2, vsBlob->GetBufferPointer(), vsBlob->GetBufferSize(), &inputLayout);
context->IASetInputLayout(inputLayout.Get());`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `D3D12_INPUT_ELEMENT_DESC layout[] = {
    { "POSITION", 0, DXGI_FORMAT_R32G32B32_FLOAT, 0, 0, D3D12_INPUT_CLASSIFICATION_PER_VERTEX_DATA, 0 },
    { "TEXCOORD", 0, DXGI_FORMAT_R32G32_FLOAT,    0, D3D12_APPEND_ALIGNED_ELEMENT, D3D12_INPUT_CLASSIFICATION_PER_VERTEX_DATA, 0 },
};

// PSO 作成時に psoDesc.InputLayout = { layout, 2 }; として登録する`
      }
    },
    tips: "HLSL 側の頂点シェーダーで `COLOR` を受け取っているのに C++ 側の配列に `COLOR` を書き忘れると、作成時にエラーになります。",
    terms: ["struct", "頂点バッファ", "HLSL", "UV座標"],
    related: [
      { id: "dx-compile-shader", label: "D3DCompileFromFile（シェーダー読み込み）" },
      { id: "dx-create-buffer", label: "CreateBuffer（頂点バッファ作成）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11device-createinputlayout"
  },

  // =========================================================================
  // 6. DirectX 基礎: 定数バッファの毎フレーム更新
  // =========================================================================
  {
    id: "dx-update-cbuffer",
    group: "directx",
    category: "dx-buffer-shader",
    categoryLabel: "DirectX 基礎（バッファ・シェーダー・描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "UpdateSubresource / Map（毎フレームの行列や色を GPU へ送る）",
    signature: "void ID3D11DeviceContext::UpdateSubresource(ID3D11Resource* pDst, ..., const void* pSrcData, ...)\nHRESULT ID3D12Resource::Map(UINT Subresource, ..., void** ppData)",
    keywords: ["UpdateSubresource", "Map", "Unmap", "memcpy", "定数バッファ", "VSSetConstantBuffers", "WVP", "データ送信"],
    oneLiner: "C++ で毎フレーム計算した WVP [[行列]] や色を、GPU 側の[[定数バッファ]]へコピーして反映します。",
    formula: {
      expression: "C++ (XMFLOAT4X4 wvp)  ──(UpdateSubresource / Map+memcpy)──▶  GPU 定数バッファ (register(b0))",
      note: "定数バッファに送る行列は、事前に `XMMatrixTranspose` で縦横を入れ替えてからコピーするのが基本です。"
    },
    explanation: "キャラクターが動くたびに新しいワールド行列を GPU へ送る必要があります。DX11 では `UpdateSubresource` 1行（または `Map`/`Unmap`）で書き換え、DX12 では Upload ヒープのバッファを `Map` して `memcpy` で書き込みます。",
    params: [
      { name: "pDst / pSrcData", desc: "書き込み先の定数バッファと、コピー元の C++ 構造体データ" },
      { name: "ppData", desc: "GPU バッファに書き込むためのポインタを受け取る変数" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `struct ConstantData { XMFLOAT4X4 wvp; XMFLOAT4 color; };
ConstantData cbData = { wvpTransposed, XMFLOAT4(1, 1, 1, 1) };

// GPU の定数バッファへコピーし、0番スロット (b0) にセット
context->UpdateSubresource(constantBuffer.Get(), 0, nullptr, &cbData, 0, 0);
context->VSSetConstantBuffers(0, 1, constantBuffer.GetAddressOf());
context->PSSetConstantBuffers(0, 1, constantBuffer.GetAddressOf());`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `ConstantData* mappedPtr = nullptr;
constantBuffer->Map(0, nullptr, reinterpret_cast<void**>(&mappedPtr));
*mappedPtr = cbData; // memcpy でも可
constantBuffer->Unmap(0, nullptr);

// コマンドリストのルートパラメータ 0 番 (b0) へ GPU アドレスをセット
cmdList->SetGraphicsRootConstantBufferView(0, constantBuffer->GetGPUVirtualAddress());`
      }
    },
    tips: "DX11 では `VSSetConstantBuffers`（頂点用）だけでなく、ピクセルシェーダーで色を使う場合は `PSSetConstantBuffers` も呼ぶのを忘れないでください。",
    terms: ["定数バッファ", "行列", "行列の転置", "HLSL"],
    related: [
      { id: "dxmath-matrix-ops", label: "XMMatrixTranspose（送信前の行列転置）" },
      { id: "dx-create-buffer", label: "CreateBuffer（定数バッファの作成）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11devicecontext-updatesubresource"
  },

  // =========================================================================
  // 7. DirectX 基礎: 描画実行
  // =========================================================================
  {
    id: "dx-draw",
    group: "directx",
    category: "dx-buffer-shader",
    categoryLabel: "DirectX 基礎（バッファ・シェーダー・描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "Draw / DrawIndexed（頂点データからポリゴンを描画する）",
    signature: "void Draw(UINT VertexCount, UINT StartVertexLocation)\nvoid DrawIndexed(UINT IndexCount, UINT StartIndexLocation, INT BaseVertexLocation)",
    keywords: ["Draw", "DrawIndexed", "DrawInstanced", "DrawIndexedInstanced", "描画", "三角形", "ポリゴン", "頂点バッファ", "インデックスバッファ"],
    oneLiner: "設定した[[頂点バッファ]]やシェーダーを使って、GPU に「今すぐ画面に三角形を描け！」と命令を出します。",
    formula: {
      expression: "描かれる三角形の枚数 = VertexCount / 3  （Triangle List 設定時）\nインデックスありの場合: 描かれる三角形の枚数 = IndexCount / 3",
      note: "たとえば四角形（三角形2枚）をインデックス付きで描くなら `IndexCount = 6` を渡します。"
    },
    explanation: "[[頂点バッファ]]・シェーダー・[[ビューポート]]などをすべてセットし終えた最後に呼びます。頂点の順番だけでそのまま描くのが `Draw`、[[インデックスバッファ]]の番号を使って頂点を共有しながら描くのが `DrawIndexed` です（DX12 では `DrawInstanced` / `DrawIndexedInstanced` を使います）。",
    params: [
      { name: "VertexCount / IndexCount", desc: "描画に使う頂点の数（またはインデックス番号の数）" },
      { name: "StartVertexLocation", desc: "バッファの先頭から何番目の頂点から描き始めるか（通常は 0）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `// トポロジ（3頂点で1つの三角形）と頂点バッファをセットして描画
UINT stride = sizeof(Vertex), offset = 0;
context->IASetPrimitiveTopology(D3D11_PRIMITIVE_TOPOLOGY_TRIANGLELIST);
context->IASetVertexBuffers(0, 1, vertexBuffer.GetAddressOf(), &stride, &offset);

// 三角形1枚（頂点3個）を描画
context->Draw(3, 0);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `// DX12 では引数が「インスタンス数=1」を含む DrawInstanced になる
cmdList->IASetPrimitiveTopology(D3D_PRIMITIVE_TOPOLOGY_TRIANGLELIST);
cmdList->IASetVertexBuffers(0, 1, &vbView);

// 三角形1枚（頂点3個 × 1インスタンス）を描画
cmdList->DrawInstanced(3, 1, 0, 0);`
      }
    },
    tips: "Draw を呼んでいるのに画面が真っ黒なときは、①頂点データの並び（時計回り）、②WVP行列の転置、③[[ビューポート]]の設定忘れ の3つを最初に確認しましょう。",
    terms: ["頂点バッファ", "インデックスバッファ", "ビューポート"],
    related: [
      { id: "dx-create-buffer", label: "CreateBuffer（頂点バッファ作成）" },
      { id: "dx-viewport", label: "RSSetViewports（描画範囲の設定）" },
      { id: "dx-clear-present", label: "Present（描画結果を画面に出す）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11devicecontext-draw"
  },

  // =========================================================================
  // 8. DirectX 基礎: ビューポート設定
  // =========================================================================
  {
    id: "dx-viewport",
    group: "directx",
    category: "dx-render-state",
    categoryLabel: "DirectX 基礎（テクスチャ・描画設定）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "RSSetViewports（画面内の描画範囲・サイズを指定する）",
    signature: "void RSSetViewports(UINT NumViewports, const D3D11_VIEWPORT* pViewports)",
    keywords: ["RSSetViewports", "D3D11_VIEWPORT", "D3D12_VIEWPORT", "ビューポート", "画面サイズ", "描画範囲", "画面が真っ黒"],
    oneLiner: "ウィンドウの「どこからどこまでの幅・高さ」に描画結果を映し出すかを設定します。",
    formula: {
      expression: "画面X = (ndcX + 1) × 0.5 × Width + TopLeftX\n画面Y = (1 - ndcY) × 0.5 × Height + TopLeftY",
      note: "シェーダーが出した `-1 〜 +1` の座標を、実際のピクセル座標（例: `0 〜 1280`、`0 〜 720`）へ引き伸ばす計算式です。"
    },
    explanation: "[[ビューポート]]を設定しないと幅・高さが 0 のままになり、どれだけ描画しても画面が真っ黒になります。画面全体に映す場合は `TopLeftX=0, TopLeftY=0, Width=1280, Height=720, MinDepth=0.0f, MaxDepth=1.0f` を指定します。",
    params: [
      { name: "Width / Height", desc: "描画領域の横幅・縦幅（ピクセル単位）" },
      { name: "MinDepth / MaxDepth", desc: "奥行きの範囲（必ず 0.0f と 1.0f にする）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `D3D11_VIEWPORT vp = {};
vp.TopLeftX = 0.0f;
vp.TopLeftY = 0.0f;
vp.Width    = 1280.0f;
vp.Height   = 720.0f;
vp.MinDepth = 0.0f;
vp.MaxDepth = 1.0f;

context->RSSetViewports(1, &vp);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `D3D12_VIEWPORT vp = {};
vp.TopLeftX = 0.0f;
vp.TopLeftY = 0.0f;
vp.Width    = 1280.0f;
vp.Height   = 720.0f;
vp.MinDepth = 0.0f;
vp.MaxDepth = 1.0f;

// DX12 はシザー矩形 (RSSetScissorRects) もセットで必要
D3D12_RECT scissor = { 0, 0, 1280, 720 };
cmdList->RSSetViewports(1, &vp);
cmdList->RSSetScissorRects(1, &scissor);`
      }
    },
    tips: "DirectX 12 では `RSSetViewports` だけでなく `RSSetScissorRects`（切り抜き範囲）も一緒にセットしないと何も描画されないので注意しましょう。",
    terms: ["ビューポート", "HLSL"],
    related: [
      { id: "dx-draw", label: "Draw / DrawIndexed（描画実行）" },
      { id: "dxmath-matrix-camera", label: "XMMatrixPerspectiveFovLH（縦横比の指定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11devicecontext-rssetviewports"
  },

  // =========================================================================
  // 9. DirectX 基礎: テクスチャと SRV 作成
  // =========================================================================
  {
    id: "dx-texture-srv",
    group: "directx",
    category: "dx-render-state",
    categoryLabel: "DirectX 基礎（テクスチャ・描画設定）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateTexture2D / CreateShaderResourceView（画像を貼り付けるテクスチャ作成）",
    signature: "HRESULT ID3D11Device::CreateTexture2D(const D3D11_TEXTURE2D_DESC*, const D3D11_SUBRESOURCE_DATA*, ID3D11Texture2D**)\nHRESULT CreateShaderResourceView(...)",
    keywords: ["CreateTexture2D", "CreateShaderResourceView", "SRV", "テクスチャ", "画像", "2D", "スプライト", "貼り付け", "UV座標"],
    oneLiner: "画像データ（RGBA）を GPU メモリに作成し、シェーダーから読める「テクスチャビュー (SRV)」を作ってセットします。",
    formula: {
      expression: "1行のバイト数 (SysMemPitch) = 画像の幅(Width) × 4バイト (RGBA 8bit時)\n画像データ (CPU)  ──▶  Texture2D (VRAM)  ──▶  SRV (register(t0))",
      note: "テクスチャそのものだけでなく、「シェーダーから読むための窓口（SRV）」を作って `PSSetShaderResources` で渡すのがルールです。"
    },
    explanation: "キャラクターの絵や床の模様を表示するには、画像（PNG などをデコードした RGBA 配列）から `Texture2D` を作り、[[HLSL]] の `Texture2D tex : register(t0);` へ SRV を紐づけます（PNG/DDS 読み込みには DirectXTex ライブラリもよく使います）。",
    params: [
      { name: "Width / Height", desc: "テクスチャ画像の横ピクセル数・縦ピクセル数" },
      { name: "SysMemPitch", desc: "画像横1列ぶんのバイト数（RGBA なら Width * 4）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `D3D11_TEXTURE2D_DESC td = {};
td.Width = width; td.Height = height;
td.MipLevels = 1; td.ArraySize = 1;
td.Format = DXGI_FORMAT_R8G8B8A8_UNORM;
td.SampleDesc.Count = 1;
td.Usage = D3D11_USAGE_DEFAULT;
td.BindFlags = D3D11_BIND_SHADER_RESOURCE;

D3D11_SUBRESOURCE_DATA init = { rgbaPixels, width * 4, 0 };
ComPtr<ID3D11Texture2D> tex;
ComPtr<ID3D11ShaderResourceView> srv;
device->CreateTexture2D(&td, &init, &tex);
device->CreateShaderResourceView(tex.Get(), nullptr, &srv);
context->PSSetShaderResources(0, 1, srv.GetAddressOf());`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `// DX12: DEFAULT ヒープに Texture2D を作り、SRV ヒープへ CreateShaderResourceView で登録
D3D12_SHADER_RESOURCE_VIEW_DESC srvDesc = {};
srvDesc.Format = DXGI_FORMAT_R8G8B8A8_UNORM;
srvDesc.ViewDimension = D3D12_SRV_DIMENSION_TEXTURE2D;
srvDesc.Shader4ComponentMapping = D3D12_DEFAULT_SHADER_4_COMPONENT_MAPPING;
srvDesc.Texture2D.MipLevels = 1;
device->CreateShaderResourceView(texResource.Get(), &srvDesc, srvCpuHandle);`
      }
    },
    tips: "画像が真っ黒になったり表示されないときは、①[[UV座標]]が 0〜1 に入っているか、②サンプラーをセットしたか を確認してください。",
    terms: ["VRAM", "HLSL", "UV座標"],
    related: [
      { id: "dx-sampler", label: "CreateSamplerState（テクスチャの拡大縮小・繰り返し設定）" },
      { id: "dxmath-matrix-ortho-offcenter", label: "XMMatrixOrthographicOffCenterLH（2D表示用行列）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11device-createtexture2d"
  },

  // =========================================================================
  // 10. DirectX 基礎: サンプラーステート
  // =========================================================================
  {
    id: "dx-sampler",
    group: "directx",
    category: "dx-render-state",
    categoryLabel: "DirectX 基礎（テクスチャ・描画設定）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateSamplerState / D3D12_STATIC_SAMPLER_DESC（画像の補間・繰り返し方法）",
    signature: "HRESULT ID3D11Device::CreateSamplerState(const D3D11_SAMPLER_DESC* pSamplerDesc, ID3D11SamplerState** ppSamplerState)",
    keywords: ["CreateSamplerState", "D3D12_STATIC_SAMPLER_DESC", "サンプラー", "SamplerState", "ドット絵", "ぼかし", "WRAP", "CLAMP", "UV座標"],
    oneLiner: "テクスチャを拡大したとき「滑らかにぼかすか（LINEAR）／ドット絵をくっきり見せるか（POINT）」などのルールを決めます。",
    formula: {
      expression: "Filter: MIN_MAG_MIP_LINEAR (なめらか)  /  MIN_MAG_MIP_POINT (ドットくっきり)\nAddressU/V: WRAP (タイル繰り返し)      /  CLAMP (端を引き伸ばす)",
      note: "ピクセルシェーダーで `tex.Sample(samp, input.uv)` を呼ぶときに使われる設定です。"
    },
    explanation: "2D のドット絵ゲームを作るときにデフォルトの `LINEAR` を使うとキャラがぼやけてしまうため、`POINT` に切り替えるとくっきり表示できます。また [[UV座標]] が `1.0` を超えたときに画像をタイル状に並べる（`WRAP`）か端で止める（`CLAMP`）かもここで設定します。",
    params: [
      { name: "Filter", desc: "拡大・縮小時の補間方法（LINEAR=滑らか、POINT=ドット絵向き）" },
      { name: "AddressU, AddressV", desc: "UV座標が 0〜1 をはみ出したときの振る舞い（WRAP / CLAMP）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `D3D11_SAMPLER_DESC sd = {};
sd.Filter   = D3D11_FILTER_MIN_MAG_MIP_LINEAR; // ドット絵なら FILTER_MIN_MAG_MIP_POINT
sd.AddressU = D3D11_TEXTURE_ADDRESS_WRAP;
sd.AddressV = D3D11_TEXTURE_ADDRESS_WRAP;
sd.AddressW = D3D11_TEXTURE_ADDRESS_WRAP;

ComPtr<ID3D11SamplerState> sampler;
device->CreateSamplerState(&sd, &sampler);
context->PSSetSamplers(0, 1, sampler.GetAddressOf());`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `// DX12 ではルートシグネチャの StaticSampler に直接埋め込むのが簡単
D3D12_STATIC_SAMPLER_DESC sd = {};
sd.Filter = D3D12_FILTER_MIN_MAG_MIP_LINEAR;
sd.AddressU = D3D12_TEXTURE_ADDRESS_MODE_WRAP;
sd.AddressV = D3D12_TEXTURE_ADDRESS_MODE_WRAP;
sd.AddressW = D3D12_TEXTURE_ADDRESS_MODE_WRAP;
sd.ShaderRegister = 0; // register(s0)
sd.ShaderVisibility = D3D12_SHADER_VISIBILITY_PIXEL;`
      }
    },
    tips: "UI アイコンの端に変な線がにじみ出る場合は、`WRAP` ではなく `CLAMP` にすると直ります。",
    terms: ["UV座標", "HLSL"],
    related: [
      { id: "dx-texture-srv", label: "CreateTexture2D / SRV（テクスチャの作成）" },
      { id: "dx-blend-state", label: "CreateBlendState（半透明アルファブレンド）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11device-createsamplerstate"
  },

  // =========================================================================
  // 11. DirectX 基礎: 深度バッファ（Zバッファ）
  // =========================================================================
  {
    id: "dx-depth-stencil",
    group: "directx",
    category: "dx-render-state",
    categoryLabel: "DirectX 基礎（テクスチャ・描画設定）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateDepthStencilView / ClearDepthStencilView（3Dの手前・奥を正しく判定）",
    signature: "HRESULT CreateDepthStencilView(...)\nvoid ClearDepthStencilView(DSV, UINT ClearFlags, FLOAT Depth, UINT8 Stencil)",
    keywords: ["CreateDepthStencilView", "ClearDepthStencilView", "Zバッファ", "深度バッファ", "奥行き", "前後関係", "めり込み", "3D描画"],
    oneLiner: "カメラからの距離（奥行き Z 値）を記録して、「手前にあるモデルが奥のモデルを正しく隠す」ようにします。",
    formula: {
      expression: "新しいピクセルの Z < すでに描かれた Z  なら上書き（手前なので描く）\n毎フレームのクリア値: Depth = 1.0f（一番遠い状態にリセット）",
      note: "Z バッファを毎フレーム `1.0f` でクリアし忘れると、前の絵より手前の物がなく1つも描画されなくなります。"
    },
    explanation: "3D モデルを複数描くとき、Z バッファ（深度バッファ）が無いと「後から描いたモデルが、手前にあるはずのモデルを上から塗りつぶす」というおかしな表示になります。`DXGI_FORMAT_D24_UNORM_S8_UINT` や `D32_FLOAT` 形式のテクスチャを作って `OMSetRenderTargets` へ一緒に渡します。",
    params: [
      { name: "ClearFlags", desc: "深度を消すときは D3D11_CLEAR_DEPTH（DX12 は D3D12_CLEAR_FLAG_DEPTH）" },
      { name: "Depth", desc: "リセットする初期の奥行き値（通常は一番奥の 1.0f）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `// 1. RTV と一緒に DSV をセット
context->OMSetRenderTargets(1, rtv.GetAddressOf(), dsv.Get());

// 2. 毎フレーム画面クリアと一緒に、奥行きも 1.0f にリセット！
context->ClearRenderTargetView(rtv.Get(), clearColor);
context->ClearDepthStencilView(dsv.Get(), D3D11_CLEAR_DEPTH, 1.0f, 0);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `// 1. RTV と DSV の両方をセット
cmdList->OMSetRenderTargets(1, &rtvHandle, FALSE, &dsvHandle);

// 2. 毎フレーム画面クリアと一緒に、奥行きも 1.0f にリセット！
cmdList->ClearRenderTargetView(rtvHandle, clearColor, 0, nullptr);
cmdList->ClearDepthStencilView(dsvHandle, D3D12_CLEAR_FLAG_DEPTH, 1.0f, 0, 0, nullptr);`
      }
    },
    tips: "`ClearRenderTargetView` だけ呼んで `ClearDepthStencilView` を忘れると、2フレーム目から画面が真っ暗（または最初の1フレームしか映らない）というバグになります。",
    terms: ["ComPtr"],
    related: [
      { id: "dx-clear-present", label: "ClearRenderTargetView / Present" },
      { id: "dx-blend-state", label: "CreateBlendState（半透明描画の注意点）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11devicecontext-cleardepthstencilview"
  },

  // =========================================================================
  // 12. DirectX 基礎: ブレンドステート（半透明）
  // =========================================================================
  {
    id: "dx-blend-state",
    group: "directx",
    category: "dx-render-state",
    categoryLabel: "DirectX 基礎（テクスチャ・描画設定）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateBlendState / D3D12_BLEND_DESC（半透明・アルファブレンド・加算合成）",
    signature: "HRESULT ID3D11Device::CreateBlendState(const D3D11_BLEND_DESC* pBlendStateDesc, ID3D11BlendState** ppBlendState)",
    keywords: ["CreateBlendState", "OMSetBlendState", "D3D12_BLEND_DESC", "アルファブレンド", "半透明", "透過", "PNG", "加算合成", "エフェクト"],
    oneLiner: "PNG 画像の透明部分（アルファ値）を透かして見せたり、炎・レーザーのような光る加算合成を行ったりします。",
    formula: {
      expression: "通常の半透明: 最終色 = 新しい色 × Alpha + 背景色 × (1 - Alpha)\n加算合成(光): 最終色 = 新しい色 × Alpha + 背景色 × 1",
      note: "アルファ値 (Alpha) が `0.0` なら背景色 100%（完全透明）、`0.5` なら半分透け、`1.0` なら不透明になります。"
    },
    explanation: "DirectX は初期状態では[[アルファブレンド]]が OFF のため、透明部分のある PNG を描いても背景が黒や白で塗りつぶされます。`BlendEnable = TRUE` にして `SRC_ALPHA` と `INV_SRC_ALPHA` を設定することで綺麗に透けます。",
    params: [
      { name: "BlendEnable", desc: "TRUE にすると半透明ブレンドが有効になる" },
      { name: "SrcBlend / DestBlend", desc: "新しく描く色の割合（SRC_ALPHA）と、背景色の割合（INV_SRC_ALPHA / ONE）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `D3D11_BLEND_DESC bd = {};
bd.RenderTarget[0].BlendEnable = TRUE;
bd.RenderTarget[0].SrcBlend  = D3D11_BLEND_SRC_ALPHA;
bd.RenderTarget[0].DestBlend = D3D11_BLEND_INV_SRC_ALPHA;
bd.RenderTarget[0].BlendOp   = D3D11_BLEND_OP_ADD;
bd.RenderTarget[0].SrcBlendAlpha  = D3D11_BLEND_ONE;
bd.RenderTarget[0].DestBlendAlpha = D3D11_BLEND_ZERO;
bd.RenderTarget[0].BlendOpAlpha   = D3D11_BLEND_OP_ADD;
bd.RenderTarget[0].RenderTargetWriteMask = D3D11_COLOR_WRITE_ENABLE_ALL;

ComPtr<ID3D11BlendState> blendState;
device->CreateBlendState(&bd, &blendState);
context->OMSetBlendState(blendState.Get(), nullptr, 0xFFFFFFFF);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `// DX12 では PSO の BlendState に直接設定する
D3D12_RENDER_TARGET_BLEND_DESC& rt = psoDesc.BlendState.RenderTarget[0];
rt.BlendEnable = TRUE;
rt.SrcBlend  = D3D12_BLEND_SRC_ALPHA;
rt.DestBlend = D3D12_BLEND_INV_SRC_ALPHA;
rt.BlendOp   = D3D12_BLEND_OP_ADD;
rt.SrcBlendAlpha  = D3D12_BLEND_ONE;
rt.DestBlendAlpha = D3D12_BLEND_ZERO;
rt.BlendOpAlpha   = D3D12_BLEND_OP_ADD;
rt.RenderTargetWriteMask = D3D12_COLOR_WRITE_ENABLE_ALL;`
      }
    },
    tips: "3D で半透明オブジェクトを複数描くときは、「不透明を先に全部描く → 半透明をカメラから遠い順に描く」のが綺麗に透かすコツです。",
    terms: ["アルファブレンド"],
    related: [
      { id: "dx-texture-srv", label: "CreateTexture2D / SRV（透過PNGテクスチャ）" },
      { id: "dx-depth-stencil", label: "ClearDepthStencilView（深度バッファとの併用）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11device-createblendstate"
  }
]);
